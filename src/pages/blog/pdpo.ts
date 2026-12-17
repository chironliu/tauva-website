import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const principles = 'https://www.pcpd.org.hk/english/resources_centre/publications/files/guidance_ethical_e.pdf#page=40';
const checklist = 'https://www.pcpd.org.hk/english/resources_centre/publications/files/guidelines_ai_employees.pdf';
const retention = 'https://www.info.gov.hk/gia/general/201611/23/P2016112300424.htm';

export const pdpo: Record<Locale, Article> = {
  'zh-HK': {
    topic: '香港私隱與 AI',
    alt: '多條資料線經過篩選，只有部分資料到達目的地',
    summary: '貨運團隊要核對件數，需要把收件人的電話一併交給 AI 嗎？從一張運單開始，按香港《個人資料（私隱）條例》（PDPO）梳理用途、權限、保留期及人工覆核。',
    sections: [
      {
        id: 'purpose', heading: '能否先用不含個人資料的樣本？',
        text: [
          '可以。先用虛構的運單編號、預期件數及實收件數試算。若工作只是找出數量差異，姓名、電話、簽名和完整地址都無需輸入。還要檢查附件、檔名、批註及掃描影像。',
          '香港保障資料原則涵蓋收集目的、保留、使用及保安等環節。若打算把原為送貨而收集的資料另作訓練，先由私隱負責人審視新用途與原目的的關係，判斷是否須取得訂明同意或有適用豁免。更換識別碼後若仍可辨認個人，仍須按個人資料處理。',
        ],
        sources: [['香港個人資料私隱專員公署 · 保障資料原則', principles]],
      },
      {
        id: 'flow', heading: '逐個環節查甚麼？',
        text: ['在試行前把以下各行交給具名負責人。每項都應有可重看的證據，例如匯出檔的欄位清單、設定畫面或刪除測試紀錄。'],
        table: [
          ['環節', '具體檢查', '負責人及證據'],
          ['匯出', '只保留編號及兩個件數欄位', '營運主管確認三欄樣本'],
          ['接入', '以唯讀帳戶測試指定資料夾與受限資料夾', '管理員記錄允許與拒絕各一次'],
          ['生成', '核對輸入、輸出、日誌及備份由誰接收和保留多久', '採購核對合約、處理地點及分判商'],
          ['結束', '撤銷權限，檢查原檔、快取及記錄如何清理', '系統負責人記錄日期及仍待清理的副本'],
        ],
        sources: [['香港政府 · 個人資料保留', retention]],
      },
      {
        id: 'review', heading: '如何測試應停用的情況？',
        text: ['以下是試行建議，樣本量及期限由項目團隊釐定。20 份樣本只能協助找出流程問題，不能證明整個系統合規。'],
        steps: [
          '建立 15 份數量相符及 5 份不符的虛構運單，預先寫下正確結果。分別記錄漏報和誤報。',
          '用未獲授權的帳戶查詢受限文件。若答案、摘要、引文或檔名透露內容，立即暫停接駁並交由負責人調查。',
          '請同事按內部指引覆核差異、報告錯誤及處理誤傳。停止試行時，驗證撤權和刪除流程。',
        ],
        sources: [['私隱專員公署 · 僱員使用生成式 AI 指引清單', checklist]],
      },
      {
        id: 'record', heading: '何時可考慮擴大範圍？',
        text: ['先由資料及業務負責人覆核用途、例外個案及供應商回覆。若處理地點或刪除安排仍未明確，維持虛構樣本。本文是項目規劃參考，個別用途及行業要求請交由法律及合規顧問評估。'],
        example: '試行記錄例子　運單 A17，預期 12 件，實收 10 件。差異 2 件，交由當值主管查核，不自動通知客戶。',
      },
    ],
  },
  'zh-CN': {
    topic: '香港隐私与 AI',
    alt: '多条数据线经过筛选，只有部分数据到达目的地',
    summary: '货运团队核对件数，需要把收件人的电话一起交给 AI 吗？从一张运单开始，按香港《个人资料（私隐）条例》（PDPO）梳理用途、权限、保留期和人工复核。',
    sections: [
      {
        id: 'purpose', heading: '可以先用不含个人信息的样本吗？',
        text: [
          '可以。先用虚构的运单编号、预期件数和实收件数试算。如果工作只是找出数量差异，就无需输入姓名、电话、签名和完整地址。还要检查附件、文件名、批注和扫描图像。',
          '香港保障资料原则涉及收集目的、保留、使用和安全等环节。若要将原为送货收集的信息改作训练，先由隐私负责人判断新用途与原目的的关系，确定是否需要取得订明同意或有适用豁免。替换标识符后如果仍能识别个人，仍须按个人资料处理。',
        ],
        sources: [['香港个人资料私隐专员公署 · 保障资料原则', principles]],
      },
      {
        id: 'flow', heading: '每个环节查什么？',
        text: ['试点前将以下各项交给明确的负责人。每项都要留下可复查的证据，比如导出字段清单、设置截图或删除测试记录。'],
        table: [
          ['环节', '具体检查', '负责人和证据'],
          ['导出', '只保留编号和两个件数字段', '运营主管确认三列样本'],
          ['接入', '用只读账号测试指定文件夹和受限文件夹', '管理员记录一次允许和一次拒绝'],
          ['生成', '核对谁接收输入、输出、日志和备份，各保留多久', '采购核对合同、处理地点和分包商'],
          ['结束', '撤销权限，检查原文件、缓存和记录如何清理', '系统负责人记录日期和待清理的副本'],
        ],
        sources: [['香港政府 · 个人资料保留', retention]],
      },
      {
        id: 'review', heading: '如何测试应该停用的情况？',
        text: ['以下是试点建议，样本量和期限由项目团队确定。20 份样本只能帮助发现流程问题，不能证明整个系统合规。'],
        steps: [
          '创建 15 份数量相符和 5 份不符的虚构运单，预先写下正确结果。分别记录漏报和误报。',
          '用未授权账号查询受限文件。如果答案、摘要、引用或文件名透露内容，立即暂停连接并交由负责人调查。',
          '请同事按内部指引复核差异、报告错误和处理误传。停止试点时，验证撤权和删除流程。',
        ],
        sources: [['私隐专员公署 · 员工使用生成式 AI 指引清单', checklist]],
      },
      {
        id: 'record', heading: '何时可以考虑扩大范围？',
        text: ['先由数据和业务负责人复核用途、例外情况和供应商回复。如果处理地点或删除安排仍不明确，继续使用虚构样本。本文供项目规划参考，具体用途和行业要求请交由法律与合规顾问评估。'],
        example: '试点记录示例　运单 A17，预期 12 件，实收 10 件。差异 2 件，交给值班主管核对，不自动通知客户。',
      },
    ],
  },
  en: {
    topic: 'Hong Kong privacy',
    alt: 'A filter admits only selected data paths to the destination',
    summary: 'Does a shipment count check require the recipient’s phone number? Map purpose, access, retention and human review under Hong Kong’s Personal Data (Privacy) Ordinance (PDPO) using one waybill.',
    sections: [
      {
        id: 'purpose', heading: 'Can the first test avoid personal data?',
        text: [
          'Yes. Use a fictional waybill reference, expected quantity and received quantity. A count check needs no names, phone numbers, signatures or street addresses. Check attachments, filenames, comments and scanned images too.',
          'Hong Kong’s data protection principles cover collection, retention, use and security. Before reusing delivery records for training, ask the privacy lead whether the proposed purpose is directly related to the original one, whether prescribed consent is needed and whether an exemption applies. Treat records as personal data if people remain identifiable after replacing an ID.',
        ],
        sources: [['PCPD · Data protection principles', principles]],
      },
      {
        id: 'flow', heading: 'What evidence should each owner keep?',
        text: ['Assign a named person to each step before starting. Keep evidence that can be checked again, such as the export schema, a settings capture or a deletion test.'],
        table: [
          ['Step', 'Check', 'Owner and evidence'],
          ['Export', 'Keep a reference and two quantities', 'Operations approves a three-column sample'],
          ['Connect', 'Test an allowed folder and a restricted one with read-only access', 'Admin records one success and one denial'],
          ['Generate', 'Identify who receives prompts, outputs, logs and backups and for how long', 'Procurement checks terms, processing locations and subcontractors'],
          ['Close', 'Revoke access and check how files, caches and logs are cleared', 'System owner records dates and outstanding copies'],
        ],
        sources: [['Hong Kong Government · Retention of personal data', retention]],
      },
      {
        id: 'review', heading: 'What should stop the pilot?',
        text: ['This is an example test design. A set of 20 samples can expose workflow problems. It cannot establish regulatory compliance.'],
        steps: [
          'Create 15 matching waybills and five discrepancies. Record expected results before testing. Count misses and false alarms separately.',
          'Ask about a restricted file with an unauthorised account. Pause the connector and escalate if an answer, excerpt, citation or filename reveals restricted information.',
          'Have staff practise reviewing exceptions, reporting errors and handling accidental disclosures. Verify revocation and deletion when closing the pilot.',
        ],
        sources: [['PCPD · Employee generative AI guidelines checklist', checklist]],
      },
      {
        id: 'record', heading: 'When is a broader trial appropriate?',
        text: ['Ask business and data owners to review the purpose, exceptions and supplier responses. Stay with fictional samples while locations or deletion procedures remain unclear. This planning guide cannot determine your obligations. Seek legal and compliance review for your specific use and sector.'],
        example: 'Example record · Waybill A17. Expected 12 units, received 10. Route the two-unit difference to the shift lead without notifying the customer automatically.',
      },
    ],
  },
};
