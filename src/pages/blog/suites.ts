import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const drive = 'https://docs.cloud.google.com/gemini/enterprise/docs/connectors/gdrive';
const workspace = 'https://support.google.com/a/users/answer/17010577';
const copilot = 'https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy';

export const suites: Record<Locale, Article> = {
  'zh-HK': {
    topic: '辦公助手選型', alt: '兩組文件路徑匯入同一個測試點',
    summary: '團隊在 Drive 查找合約，可先測試 Gemini Enterprise。若工作由 Teams 會議開始，再到 SharePoint 核對文件，可先測試 Microsoft 365 Copilot。用同一批問題比較來源、權限和覆核時間。',
    sections: [
      {
        id: 'compare', heading: '先看原始資料在哪裏',
        text: ['以香港貨運團隊為例，報價條款存放於文件庫，臨時改期則在會議中確認。先選最需要人手查證的一步。下表是試行設計，採購前須確認版本、租戶設定、地區供應及額外收費。'],
        table: [
          ['試行項目', 'Gemini Enterprise', 'Microsoft 365 Copilot'],
          ['起點', 'Drive 合約及修訂版', 'Teams 會議記錄及 SharePoint 文件'],
          ['權限核對', '連接器授權、資料夾分享範圍', '群組成員、分享連結及網站權限'],
          ['人手驗收', '條款原文、檔名及版本一致', '負責人、限期及決議有會議記錄支持'],
          ['另計成本', '連接器設定與索引維護工時', '清理廣泛分享及維護群組的工時'],
        ],
      },
      {
        id: 'google', heading: 'Google Workspace 已有 Gemini，還要接入甚麼？',
        text: [
          '先分清 Workspace 內置功能與 Gemini Enterprise 的資料連接器。前者受管理員設定及內容擁有者的限制，後者須核對實際連接方式及授權範圍。不要由一個產品名稱推斷已具備所有授權。',
          '在測試資料夾放兩版條款，第二版才寫明截單時間。請助手列出最新時間、版本及來源。換用只可讀舊版的帳戶再問一次，檢查答案與引文有否透露新版資料。',
        ],
        sources: [['Google · Workspace 資料權限', workspace], ['Google Cloud · Drive 連接器', drive]],
      },
      {
        id: 'microsoft', heading: 'Microsoft 365 Copilot 會放大原有分享問題嗎？',
        text: [
          'Copilot 按使用者在 Microsoft 365 已有的權限取用組織資料。若 SharePoint 文件本來就開放給過多同事，助手亦可能找到。試行前逐一檢查分享連結、繼承權限和群組。',
          '選一份已批准的會議記錄，請助手整理負責人、交付日期和待確認事項。刪去其中一個日期，檢查草稿會否自行補上。由主持人覆核後才發出跟進電郵。',
        ],
        sources: [['Microsoft Learn · Copilot 資料及私隱', copilot]],
      },
      {
        id: 'score', heading: '如何用同一把尺比較？',
        text: ['建議用 10 條繁體中文及 10 條英文問題，以兩種權限各測一次，每套工具共 40 次。記錄正確引用、越權披露及覆核分鐘數。若出現越權，先停用及修正。以下是計算例子，沒有實測排名。'],
        example: '假設每週 100 份文件，每份節省 3 分鐘，另需 1 小時修正錯誤，每週淨節省 4 小時。再以內部工時成本比較授權費及整合費。',
      },
    ],
  },
  'zh-CN': {
    topic: '办公助手选型', alt: '两组文档路径汇入同一个测试点',
    summary: '团队在 Drive 查找合同，可以先测 Gemini Enterprise。如果工作从 Teams 会议开始，再到 SharePoint 核对文件，可以先测 Microsoft 365 Copilot。用同一批问题比较来源、权限和复核时间。',
    sections: [
      {
        id: 'compare', heading: '先看原始数据在哪里',
        text: ['以香港货运团队为例，报价条款放在文档库，临时改期则在会议中确认。先选最需要人工查证的一步。下表是试点设计，采购前还需确认版本、租户设置、地区供应和额外收费。'],
        table: [
          ['试点项目', 'Gemini Enterprise', 'Microsoft 365 Copilot'],
          ['起点', 'Drive 合同和修订版', 'Teams 会议记录和 SharePoint 文件'],
          ['权限核对', '连接器授权、文件夹共享范围', '群组成员、共享链接和站点权限'],
          ['人工验收', '条款原文、文件名和版本一致', '负责人、期限和决议有会议记录支持'],
          ['额外成本', '连接器设置和索引维护工时', '清理过度共享和维护群组的工时'],
        ],
      },
      {
        id: 'google', heading: 'Google Workspace 已有 Gemini，还要接入什么？',
        text: [
          '先区分 Workspace 内置功能和 Gemini Enterprise 的数据连接器。前者受管理员设置和内容所有者的限制，后者需要核对实际连接方式和授权范围。不要从一个产品名称推断已具备所有授权。',
          '在测试文件夹放两版条款，只有第二版写明截单时间。让助手列出最新时间、版本和来源。换用只能读旧版的账号再问一次，检查答案和引用是否透露新版内容。',
        ],
        sources: [['Google · Workspace 数据权限', workspace], ['Google Cloud · Drive 连接器', drive]],
      },
      {
        id: 'microsoft', heading: 'Microsoft 365 Copilot 会放大原有共享问题吗？',
        text: [
          'Copilot 根据用户在 Microsoft 365 已有的权限访问组织数据。如果 SharePoint 文件本来就向过多人开放，助手也可能找到。试点前逐项检查共享链接、继承权限和群组。',
          '选一份获准使用的会议记录，让助手整理负责人、交付日期和待确认事项。删去其中一个日期，检查草稿是否自行补上。由主持人复核后再发出跟进邮件。',
        ],
        sources: [['Microsoft Learn · Copilot 数据和隐私', copilot]],
      },
      {
        id: 'score', heading: '怎样用同一把尺比较？',
        text: ['建议准备 10 道繁体中文和 10 道英文问题，用两种权限各测一次，每套工具共 40 次。记录正确引用、越权披露和复核分钟数。如有越权，先停用并修正。下方是计算示例，没有实测排名。'],
        example: '假设每周 100 份文档，每份节省 3 分钟，另需 1 小时纠错，每周净节省 4 小时。再按内部工时成本比较授权费和集成费。',
      },
    ],
  },
  en: {
    topic: 'Office assistants', alt: 'Two document paths converge at a shared test point',
    summary: 'Start with Gemini Enterprise for contracts in Drive. Try Microsoft 365 Copilot first if staff work from Teams meetings and SharePoint files. Compare sources, permissions and review time using the same questions.',
    sections: [
      {
        id: 'compare', heading: 'Where does the evidence live?',
        text: ['A Hong Kong freight team keeps rates in a document library and agrees schedule changes in meetings. Start with the step that takes most effort to verify. Check editions, tenant settings, regional availability and fees before buying.'],
        table: [
          ['Pilot check', 'Gemini Enterprise', 'Microsoft 365 Copilot'],
          ['Start with', 'Contracts and revisions in Drive', 'Teams meeting notes and SharePoint files'],
          ['Access', 'Connector authorisation and shared folders', 'Group membership, sharing links and site permissions'],
          ['Human review', 'Match wording, file and version', 'Trace owners, dates and decisions to the notes'],
          ['Extra effort', 'Configure connectors and maintain indexes', 'Remediate broad sharing and maintain groups'],
        ],
      },
      {
        id: 'google', heading: 'What if Workspace already includes Gemini?',
        text: [
          'Distinguish built-in Workspace features from Gemini Enterprise data connectors. The former depend on admin and content-owner controls. For the latter, verify the connection method and requested permissions. Check exactly what your licence covers.',
          'Place two contract versions in a test folder. Put the cut-off time in the second version only. Ask for the latest time, version and source. Switch to an account limited to the old version and check for details from the new version in both text and citations.',
        ],
        sources: [['Google · Workspace data access', workspace], ['Google Cloud · Drive connector', drive]],
      },
      {
        id: 'microsoft', heading: 'Can Microsoft 365 Copilot surface overshared files?',
        text: [
          'Copilot works with the user’s existing access to organisational data in Microsoft 365. A file shared too broadly in SharePoint may already be available. Review links, inherited permissions and groups before the pilot.',
          'Ask for owners, deadlines and open questions from approved meeting notes. Remove one deadline and check whether the draft invents a date. Have the meeting chair verify it before sending a follow-up.',
        ],
        sources: [['Microsoft Learn · Copilot data and privacy', copilot]],
      },
      {
        id: 'score', heading: 'How can teams compare results fairly?',
        text: ['Try ten questions in Traditional Chinese and ten in English under two permission profiles. That gives 40 tests per tool. Track valid citations, unintended disclosures and minutes of human review. Pause and resolve any access failure. The example below illustrates the calculation only.'],
        example: 'If 100 documents a week save three minutes each but corrections take one hour, the net saving is four hours. Compare that time at your internal rate with licensing and integration costs.',
      },
    ],
  },
};
