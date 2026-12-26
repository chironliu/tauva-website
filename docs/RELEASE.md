# 网站发布

在任一站点根目录运行 `npm run release:both`，发布两边工作区里的 Mac 租赁页改动。工具不会把一个站点的文件复制到另一个站点。先确认两边都已完成修改，命令会分别提交并推送到各自的 main。

## 首次配置

1. 两个仓库都使用 Node.js 22，执行 `npm ci`。安装 Google Chrome，浏览器验收使用本机 Chrome 和项目的 playwright-core。
2. 用 `gh auth login` 配置可读取两站构建状态的 GitHub 账号，确认两个 origin 均有推送权限。已有授权可直接复用。工具不保存密码或令牌。
3. 在常用的仓库运行 `git config --local website.peer "/另一站的仓库根目录"`。换电脑后需要重新设置。也可以在命令后加 `-- --peer "/另一站的仓库根目录"` 临时指定。

## 常用命令

| 目的 | 命令 |
| --- | --- |
| 两站租赁页预检，不提交推送 | `npm run release:both -- --check` |
| 两站租赁页发布，自定提交信息 | `npm run release:both -- -m "feat: 更新租赁配置"` |
| 当前站租赁页发布 | `npm run release:mac` |
| 其他页面，逐个指定仓库相对文件名 | `npm run release -- -m "fix: 更新导航" -- src/components/Header.tsx` |
| 两站已推送，只复查部署和线上页面 | `npm run release:both -- --verify` |

租赁页默认只选取 `src/pages/mac/` 下的 MacRental.tsx、mac.css、messages.ts、plans.ts 及 `tests/mac-rental.test.ts`。需要追加文件时在选项后用 `-- 文件名`，双站追加的文件应在两边都存在。同名文件的所有修改都会进入提交，部分暂存时会停止。请先核对 diff。

## 检查与故障处理

- 本地须在 main，且 HEAD 与远端一致。预检使用独立临时索引和目录，复用已安装的依赖，执行类型检查、测试和生产构建。租赁页另测分项金额、主机与账号询价、配置表联动和补货弹窗。手机只抽查 375px 繁中路径。涉及依赖更新时先同步本地依赖。
- 两站预检均通过才依次提交推送。Bings 走 GitHub Pages，Tauva 走 Cloudflare Workers Builds。工具按提交号等待部署成功，再读正式域名、运行公开页面检查及租赁页浏览器验收，不发送邮件、不付款。约 10 分钟未确认部署会报错。
- 两个远端不能原子发布。遇到中断先查各站 `git status -sb`、`git log -1` 和 `git ls-remote origin refs/heads/main`。若某站只完成本地提交，核实提交内容与远端后在该站执行 `git push origin HEAD:main`。已发布站点无需重复提交。修复问题后重跑原命令，或仅执行 `--verify`。不要强制推送。
- 租赁页单价在 `src/pages/mac/plans.ts`。主机按 1、3、6、12 个月对应的人民币月租计费，全期使用同一档月租。节省金额为单月档与所选档月租差乘以租期。Claude 5x / 10x 分别为每月 ¥1,400 / ¥2,300，不参与长租优惠。调整费率时同步更新单元测试及浏览器验收，发布时将修改的验收脚本作为额外文件传入。
