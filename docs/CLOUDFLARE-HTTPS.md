# 将 Tauva 官网统一到 https://www.tauva.hk

**已于 2026-12-14 通过 Cloudflare MCP 完成。无需重复创建。** 打开 [Cloudflare 控制台](https://dash.cloudflare.com/)，选择管理 `tauva.hk` 的账户即可查看。以下操作供复核或重建。

最终实测 12/12 通过。对首页、`/zh-HK/enterprise/?inquiry=1`、`/en/partner/?apply=creator&source=hk%20team` 分别测试四种主机与协议组合。三种非规范入口均返回 301，HTTPS www 直接返回 200。原 6 条 DNS 记录（含根域 2 条 MX 和 2 条 TXT）、原有域名绑定与 Worker 部署版本均未改变。新增根域绑定由 Cloudflare 管理 DNS。

执行前只读核查时，Worker `tauva-website` 只绑定了 `www.tauva.hk`。边缘证书已覆盖两个主机名。根域有邮件相关的 MX、TXT 记录，未见指向官网的 A、AAAA 或 CNAME。全区 Always Use HTTPS 处于关闭状态。以下步骤只涉及根域与 www，保留其他子域现有行为。

## 1. 让根域也能接收请求

1. 进入 Workers & Pages → **tauva-website** → Settings → Domains & Routes。保留现有的 `www.tauva.hk`。
2. 选择 Add → **Custom Domain**，输入 `tauva.hk`，不带协议和斜杠。
3. 检查预览，确认只新增官网绑定，再点 Add domain。若预览提示要替换其他业务的记录，先核实归属，保留 MX 和 TXT。Cloudflare 会管理所需的 DNS 和证书。[官方操作步骤](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
4. 等状态为 Active。在网站的 SSL/TLS → Edge Certificates 确认覆盖根域与 www。确保 `https://tauva.hk/` 可以完成 TLS 连接。无需另购证书。

## 2. 添加两条 Single Redirects

回到 Websites → **tauva.hk** → Rules → Overview。已存在的规则可点 Edit 核对。仅在重建时选择 Create rule → **Redirect Rule** → **Custom filter expression** → Edit expression。按下表每行建一条。[创建规则](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/)

| Rule name | 触发条件 |
| --- | --- |
| Tauva apex to HTTPS www | `(http.host eq "tauva.hk")` |
| Tauva www to HTTPS | `(http.host eq "www.tauva.hk" and not ssl)` |

两条的 URL redirect 均选择 **Dynamic**，输入 `concat("https://www.tauva.hk", http.request.uri.path)` 并勾选 **Preserve query string**。重建时先用 302，验证后改 301。线上已完成该步骤。通过 API 管理时位于 `http_request_dynamic_redirect` 阶段的 `Tauva website redirects` 规则集。[Cloudflare API 说明](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-api/)

第二条的 `not ssl` 限制为 HTTP，防止 HTTPS www 重定向到自身。官网单独处理，无需打开整区 Always Use HTTPS。[Cloudflare 根域跳转示例](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-root-to-www/)

## 3. 验证并改为永久跳转

在终端执行以下命令。使用已有、带尾斜杠的路径，可单独检查协议和主机名跳转。

```bash
for origin in http://tauva.hk https://tauva.hk http://www.tauva.hk https://www.tauva.hk
do
  echo "$origin"
  curl -sS -o /dev/null -D - "$origin/zh-HK/enterprise/?inquiry=1" | grep -Ei '^(HTTP/|location:)'
done
```

1. 线上前三个响应都应为 `301`（重建测试阶段为 `302`），Location 都是 `https://www.tauva.hk/zh-HK/enterprise/?inquiry=1`，查询参数只出现一次。最后一个响应应为 `200`，没有 Location。
2. 仅限重建阶段，逐条 Edit，将状态改成 **301**，保存并再次执行。前三个应为 `301`，最后一个仍为 `200`。用无痕窗口打开上述地址，确认进入企业咨询页。
3. 网站路径规范化部署后，访问 `/` 还可能有一次跳往 `/zh-HK/` 的 308，这是语言路径规则。博客上线后另测 `https://www.tauva.hk/zh-HK/blog/`、`/sitemap.xml` 和 `/robots.txt`。

若出现循环，在 Rules → Overview 暂时 Disable 新增的规则，用 curl 复查第二条的协议及已有跳转。若根域报解析或证书错误，回到第一步检查绑定状态。保留 www 和邮件配置。浏览器可能缓存 301，排查时以 curl 的首个响应为准。
