import { macLocations } from '../../i18n/locations';
import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const zones = 'https://www.hko.gov.hk/en/gts/time/time_text.htm';

const model = 'https://support.apple.com/en-us/102767';
const sharing = 'https://support.apple.com/guide/mac-help/share-the-screen-of-another-mac-mh14066/mac';
const handover = 'https://support.apple.com/en-us/102773';

export const rental: Record<Locale, Article> = {
  'zh-HK': {
    topic: '遙距租用',
    alt: '一部小型電腦與顯示遙距畫面的螢幕',
    summary: `比較${macLocations('zh-HK')}的 Mac mini 遙距租用方案時，先用辦公室網絡試做一次日常工作，再核對硬件、月租、訂閱及退租安排。附可複製的驗機清單。`,
    sections: [
      {
        id: 'quote', heading: '比較月租時，哪些項目要分開問？',
        text: [
          '先列出工作所需的 macOS 版本、記憶體及可用儲存空間。若任務是編譯應用程式，請列明開發工具版本和測試專案大小。請出租方確認能否安裝所需工具，以及由誰處理系統更新。',
          'Apple 的「關於此 Mac」會顯示晶片、記憶體及 macOS 版本。可請出租方在獲准的試用時段示範，或提供遮去序號的截圖。設備所在地及服務條款要另外核實。',
        ],
        table: [
          ['項目', '向出租方索取', '驗收依據'],
          ['主機', '型號、配置、專用或共用', '對照系統資料與訂單'],
          ['連線', '支援的客戶端、接入地點', '用日常網絡實試'],
          ['軟件訂閱', '持有人、適用資格、續期費', '逐項核對供應商條款'],
          ['月租', '幣種、按金、首次設定費', '分列首月及續租總額'],
        ],
        sources: [['Apple 如何查看 Mac 型號及配置', model]],
      },
      {
        id: 'trial', heading: '如何比較不同部署地點的連線？',
        text: [
          '用準備長期使用的裝置及網絡，分別在日常和繁忙時段做相同測試。Apple 說明螢幕共享的顯示選項會受網絡連線及螢幕大小影響。若使用其他遙距工具，請記下版本和解像度，方便重試。',
        ],
        steps: [
          '請出租方安排獲准的測試環境。用不含客戶資料的小型專案，開啟編輯器、輸入中文和捲動檔案。',
          '連續編譯同一專案三次，分別記錄首次及其後兩次的耗時。另記打字有沒有延遲，切勿把編譯時間當成網絡延遲。',
          '中斷連線後重新接入，查看工作是否保留。向出租方確認重啟後若無法登入，可找誰協助。',
        ],
        sources: [['Apple 螢幕共享與顯示選項', sharing]],
      },
      {
        id: 'return', heading: '退租前要確認哪些資料處理安排？',
        text: [
          '簽約前問清楚最後可登入的日期與時區、匯出期限及誰負責清除資料。Apple 的轉交指引說明清除前要備份。租用設備須按雙方約定交還，未經授權不要自行重設。',
          '假設越南主機按河內時間下午 6 時交還，香港的截止時間便是同日下午 7 時。預留時間核對匯出檔案、登出個人帳戶，並索取終止存取和處理備份的書面紀錄。',
        ],
        sources: [['Apple 轉交 Mac 前的準備', handover], ['香港天文台世界時間', zones]],
      },
      {
        id: 'template', heading: '可複製的 Mac mini 驗機清單',
        text: ['可在查詢時附上這段文字。把試用是否可行、交付時間和支援安排寫進訂單，避免將示範視為承諾。'],
        example: '我會從［城市］使用［裝置及網絡］連線，主要工作是［任務］。請確認［部署地區］的可用名額、主機配置、可用空間、軟件安裝權限及訂閱資格。\n\n能否安排繁忙時段試用，測試中文輸入、編譯及重新連線？請分列首月及續租費用、支援時段、退租通知期、匯出期限和資料清除安排。',
      },
    ],
  },
  'zh-CN': {
    topic: '远程租用',
    alt: '一台小型电脑和显示远程画面的屏幕',
    summary: `比较${macLocations('zh-CN')}的 Mac mini 远程租用方案时，先用办公室网络试做一次日常工作，再核对硬件、月租、订阅和退租安排。附可复制的验机清单。`,
    sections: [
      {
        id: 'quote', heading: '比较月租时，哪些项目需要单独确认？',
        text: [
          '先列出工作所需的 macOS 版本、内存和可用存储空间。如果要编译应用，请写清开发工具版本和测试项目大小。请出租方确认能否安装所需工具，以及由谁负责系统更新。',
          'Apple 的“关于本机”会显示芯片、内存和 macOS 版本。可以请出租方在获准试用时演示，或者提供遮住序列号的截图。设备所在地和服务条款需另外核实。',
        ],
        table: [
          ['项目', '向出租方索取', '验收依据'],
          ['主机', '型号、配置、独享或共享', '比对系统信息和订单'],
          ['连接', '支持的客户端、接入地点', '用日常网络实测'],
          ['软件订阅', '持有人、使用资格、续费', '逐项核对供应商条款'],
          ['月租', '币种、押金、首次设置费', '分列首月和续租总额'],
        ],
        sources: [['Apple 如何查看 Mac 型号和配置', model]],
      },
      {
        id: 'trial', heading: '如何比较不同部署地点的连接？',
        text: [
          '用日常办公的设备和网络，在普通时段和高峰期分别做同一组测试。Apple 说明屏幕共享的显示选项会受网络连接和屏幕大小影响。如果使用其他远程工具，请记下版本和分辨率，方便复测。',
        ],
        steps: [
          '请出租方安排获准使用的测试环境。用不含客户资料的小项目打开编辑器、输入中文、滚动文件。',
          '连续编译同一个项目三次，分别记录首次和后两次的耗时。单独记下打字有没有延迟，避免把编译时间当成网络延迟。',
          '断开后重新连接，检查工作进度是否保留。向出租方确认重启后如果无法登录，可以找谁协助。',
        ],
        sources: [['Apple 屏幕共享和显示选项', sharing]],
      },
      {
        id: 'return', heading: '退租时如何交接数据？',
        text: [
          '签约前问清最后可登录的日期和时区、导出期限以及谁负责清除数据。Apple 的设备交接指南说明清除前要备份。租赁设备请按双方约定交还，未经授权不要自行重置。',
          '假设越南主机按河内时间下午 6 点交还，香港的截止时间就是当天下午 7 点。预留时间核对导出的文件、退出个人账户，并索取终止访问和处理备份的书面记录。',
        ],
        sources: [['Apple 转交 Mac 前的准备工作', handover], ['香港天文台世界时间', zones]],
      },
      {
        id: 'template', heading: '可复制的 Mac mini 验机清单',
        text: ['询价时可以附上这段文字。把能否试用、交付时间和支持安排写进订单，避免把演示当成承诺。'],
        example: '我会从［城市］使用［设备和网络］连接，主要工作是［任务］。请确认［部署地区］的可用名额、主机配置、可用空间、软件安装权限和订阅资格。\n\n能否安排高峰期试用，测试中文输入、编译和断线重连？请分列首月及续租费用、支持时段、退租通知期、导出期限和数据清除安排。',
      },
    ],
  },
  en: {
    topic: 'Remote rental',
    alt: 'A compact desktop and a screen showing a remote session',
    summary: `Renting a Mac mini in ${macLocations('en')}? Use this checklist to test your connection and compare costs and handover terms.`,
    sections: [
      {
        id: 'quote', heading: 'What does the monthly fee cover?',
        text: [
          'List the macOS version, memory and free disk space the job requires. For an app build, specify the toolchain version and the size of your test project. Ask who can install tools and who handles system updates.',
          'Apple’s About This Mac window shows the chip, memory and macOS version. Ask for a demonstration during an agreed trial or a screenshot with the serial number hidden. Verify the hosting location and rental terms separately.',
        ],
        table: [
          ['Item', 'Ask for', 'How to check'],
          ['Machine', 'Model, specs, dedicated or shared use', 'Match system details to the order'],
          ['Connection', 'Client and supported locations', 'Test on your regular network'],
          ['Subscription', 'Owner, eligibility and renewal fees', 'Read the provider terms for each service'],
          ['Rent', 'Currency, deposit and setup charges', 'Separate month one from renewals'],
        ],
        sources: [['Apple guide to checking Mac specifications', model]],
      },
      {
        id: 'trial', heading: 'How can you compare connections across locations?',
        text: [
          'Repeat the same task on your usual device and network, once during a typical session and once at peak time. Apple explains that the network and screen size affect Screen Sharing display options. If you use another client, record its version and resolution so you can repeat the trial.',
        ],
        steps: [
          'Ask for an approved trial environment. Open a sample project without customer data, type in your working language and scroll through a file.',
          'Build the same project three times. Record the first run separately from the next two. Note typing lag separately because build time alone cannot measure network delay.',
          'Disconnect and reconnect. Check whether your work is still there. Ask who can help if you lose access after a restart.',
        ],
        sources: [['Apple Screen Sharing display options', sharing]],
      },
      {
        id: 'return', heading: 'Who handles data at the end of the rental?',
        text: [
          'Before signing, confirm the final login time and time zone, the export deadline and who clears the device. Apple’s handover guidance recommends backing up before erasing a Mac. Follow the rental agreement and leave any reset to the authorised party.',
          'For example, a 6 pm deadline in Hanoi means 7 pm the same day in Hong Kong. Allow time to check the exported files, sign out of personal accounts and request a written record of access removal and backup handling.',
        ],
        sources: [['Apple guidance on handing over a Mac', handover], ['Hong Kong Observatory time zones', zones]],
      },
      {
        id: 'template', heading: 'Copy this Mac mini rental checklist',
        text: ['Use this request to arrange a trial. Ask the supplier to record agreed tests, delivery dates and support terms in the order.'],
        example: 'I plan to connect from [city] using [device and network] for [task]. Please confirm availability in [hosting location], hardware, free storage, installation permissions and subscription eligibility.\n\nCan I test typing, builds and reconnection at peak time? Please separate first-month and renewal costs and specify support hours, cancellation notice, the export deadline and the data removal process.',
      },
    ],
  },
};
