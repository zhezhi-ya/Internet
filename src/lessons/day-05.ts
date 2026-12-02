import { LessonDeck } from '../types';

export const day05Lesson: LessonDeck = {
  day: 5,
  slug: 'day-05',
  stage: 'basics',
  title: '本地存储与云端同步',
  subtitle: '照片、联系人和聊天记录分别保存在哪里',
  readingMinutes: 2,
  slides: [
    {
      kind: 'cover',
      badge: '第 05 期',
      stageLabel: '网络与终端基础',
      title: '本地存储与云端同步',
      subtitle: '分清照片、通讯录与微信聊天记录的保存位置，日常清理或换新手机时不丢资料。',
      sections: [
        '机身本地与账号云端同步的区别',
        '三类常用资料的默认保存位置',
        '免费 5GB 云空间的占用分布',
        '换新手机时迁移资料的三步顺序',
      ],
    },
    {
      kind: 'comparison',
      title: '机身本地与账号云端同步的区别',
      lead: '手机里的资料只有两个去处：存在本机芯片里，或同步在品牌账号服务器上。',
      left: {
        title: '机身本地存储',
        tag: '跟手机走',
        icon: 'smartphone',
        tone: 'emerald',
        coreLabel: '保存位置与联网要求',
        coreValue: '存在手机芯片里，断网也能随时打开',
        points: [
          '读写速度快，不费流量也不占云空间',
          '手机进水损坏或遗失后无法异地找回',
          '换新机时需用换机工具或数据线搬运',
        ],
      },
      right: {
        title: '账号云端同步',
        tag: '跟账号走',
        icon: 'globe',
        tone: 'sky',
        coreLabel: '保存位置与联网要求',
        coreValue: '加密存远端服务器，登同账号即恢复',
        points: [
          '旧手机坏了丢了，新机登账号能找回',
          '免费额度常仅 5GB，存原图视频易满',
          '双向同步开启时，删相册云端也跟着删',
        ],
      },
    },
    {
      kind: 'interactive-tabs',
      title: '三类常用资料的默认保存位置',
      lead: '同样在一台手机上使用，不同资料的保存位置与恢复方式各不相同。',
      tabs: [
        {
          id: 'data-contacts',
          buttonLabel: '通讯录备忘',
          headerTitle: '联系人、日历与备忘录',
          badgeText: '跟账号走',
          icon: 'check',
          tone: 'emerald',
          rows: [
            {
              label: '默认位置',
              value: '存机身的同时，通常默认同步到手机品牌账号（华为、小米、Apple 等）。',
            },
            {
              label: '空间占用',
              value: '几千个电话号码和文字备忘加起来不足 50MB，免费云空间完全够用。',
            },
            {
              label: '换机恢复',
              value: '新手机登录同一个品牌账号并开启同步开关，号码会自动完整下载。',
            },
          ],
        },
        {
          id: 'data-photos',
          buttonLabel: '相册照片',
          headerTitle: '相机拍摄的照片与视频',
          badgeText: '视开关定',
          icon: 'film',
          tone: 'sky',
          rows: [
            {
              label: '默认位置',
              value: '拍照先存机身本地；开启“云相册同步”后，连 Wi-Fi 会自动上传副本。',
            },
            {
              label: '双向同步',
              value: '开启云同步状态下，在手机相册删照片，云端对应照片也会移入回收站。',
            },
            {
              label: '省空间法',
              value: '云空间充裕时可开“优化本机存储”，本地留缩略图，点开时再加载原片。',
            },
          ],
        },
        {
          id: 'data-wechat',
          buttonLabel: '微信记录',
          headerTitle: '微信对话、语音与文件',
          badgeText: '仅存本机',
          icon: 'message',
          tone: 'amber',
          rows: [
            {
              label: '默认位置',
              value: '好友列表和零钱跟微信账号走，但聊天记录与收发图片默认只存本机。',
            },
            {
              label: '常见误区',
              value: '直接在新手机登录微信，只有空对话框或近几日消息，旧记录不会自动出现。',
            },
            {
              label: '迁移方法',
              value: '旧手机先别退账号或清空，两机连同个 Wi-Fi，用微信“聊天记录迁移”搬运。',
            },
          ],
        },
      ],
      takeaway: '好友名单跟微信账号走，往年聊天记录只存旧手机本地，清空旧机前先迁移。',
    },
    {
      kind: 'data-meter',
      title: '免费 5GB 云空间的占用分布',
      lead: '各品牌手机账号通常免费赠送 5GB 云空间，是否够用取决于开启了哪些同步项。',
      unitTitle: '各类资料开启云同步后的常见空间消耗：',
      unitHint: '对比 5GB 免费额度',
      items: [
        {
          label: '原图与高清视频同步',
          usageText: '常需 30 ~ 200 GB',
          percent: 100,
          icon: 'film',
          tone: 'rose',
        },
        {
          label: '整机应用数据备份包',
          usageText: '常需 5 ~ 30 GB',
          percent: 68,
          icon: 'smartphone',
          tone: 'amber',
        },
        {
          label: '系统与无线网密码',
          usageText: '约 50 ~ 300 MB',
          percent: 18,
          icon: 'wifi',
          tone: 'sky',
        },
        {
          label: '通讯录、日历与备忘录',
          usageText: '不足 50 MB',
          percent: 8,
          icon: 'check',
          tone: 'emerald',
        },
      ],
      footnote: '不打算按月付费买云空间时，进系统云服务设置只关掉“相册同步”，保留通讯录与备忘录同步即可消除已满提示。',
    },
    {
      kind: 'pipeline',
      title: '换新手机时迁移资料的三步顺序',
      lead: '先恢复云端账号，再当面搬运本地文件，核对无误后再处理旧手机。',
      nodes: [
        {
          title: '第一步：登品牌账号并用换机工具',
          role: '新机登原品牌账号恢复联系人，再用官方“手机克隆 / 换机助手”传相册与软件',
          icon: 'smartphone',
          tone: 'emerald',
          indicatorNote: '两台手机连同一 Wi-Fi 并插上电源更稳',
        },
        {
          title: '第二步：单独迁移微信聊天记录',
          role: '在旧机打开“微信 → 我 → 设置 → 聊天 → 聊天记录迁移与备份”扫码传新机',
          icon: 'message',
          tone: 'sky',
          indicatorNote: '跨品牌换机也能保留对话、语音与图片',
        },
        {
          title: '第三步：核对齐全后再退旧机账号',
          role: '确认新机相册、通讯录和微信群完整后，旧机先退出云账号再恢复出厂设置',
          icon: 'shield',
          tone: 'neutral',
          indicatorNote: '先退账号再清旧机，防同步删空新机号码',
        },
      ],
      troubleshootTitle: '日常防丢资料的两个习惯',
      troubleshootSteps: [
        '记清手机品牌账号密码并绑定在用手机号，换机时才能顺利登录恢复。',
        '重要老照片每年用数据线往家里电脑或移动硬盘拷一份，双重保存最稳妥。',
      ],
    },
    {
      kind: 'summary',
      title: '第 05 期核心备忘',
      lead: '分清哪些资料跟手机走、哪些跟账号走，清理与换机都不丢数据。',
      points: [
        {
          title: '本地文件跟手机走，云同步跟账号走',
          detail: '机身本地文件断网也能看，但手机损坏难以找回；云端同步绑定账号，新机登录同账号即可恢复。',
        },
        {
          title: '免费云空间优先留给通讯录与备忘录',
          detail: '联系人与备忘录占空间极小，建议常开同步；不买付费空间时，只关相册同步即可消除提示。',
        },
        {
          title: '微信记录存本地，清旧机前先迁后退',
          detail: '换机时用微信“聊天记录迁移”搬运旧消息；旧机恢复出厂前先退云账号，防止误删同步号码。',
        },
      ],
    },
  ],
};
