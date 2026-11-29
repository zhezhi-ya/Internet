import { LessonDeck } from '../types';

export const day02Lesson: LessonDeck = {
  day: 2,
  slug: 'day-02',
  stage: 'basics',
  title: '网页、App 和小程序有什么区别？',
  subtitle: '为什么很多服务点开就能用，不用专门下载软件',
  readingMinutes: 2,
  slides: [
    {
      kind: 'cover',
      badge: '第 02 期',
      stageLabel: '网络与终端基础',
      title: '网页、App 和小程序有什么区别？',
      subtitle: '分清三种常见服务入口，按使用频率减轻手机负担。',
      sections: [
        '三种入口在安装与打开方式上的区别',
        '登录、支付与退出后台的实际表现',
        '为什么网页总提示“打开 App 看全文”',
        '不同方式占用的手机存储空间对比',
      ],
    },
    {
      kind: 'pipeline',
      title: '三种入口的直接区别：装在哪、怎么打开',
      lead: '同一家公司的服务往往同时提供三种入口，区别主要在安装方式。',
      nodes: [
        {
          title: '独立 App（手机软件）',
          role: '需从应用商店下载并安装进手机系统，在桌面生成独立图标，功能最完整',
          icon: 'smartphone',
          tone: 'neutral',
          indicatorNote: '适合微信、地图等每天高频使用的工具',
        },
        {
          title: '小程序（微信/支付宝内）',
          role: '依托在微信或支付宝内部运行，不用单独下载安装，搜名字或扫码即开',
          icon: 'message',
          tone: 'emerald',
          indicatorNote: '适合点餐、医院挂号、查快递、停车缴费',
        },
        {
          title: '网页（浏览器打开）',
          role: '通过网址链接在浏览器中直接访问，手机、平板和电脑都能打开同一页面',
          icon: 'globe',
          tone: 'sky',
          indicatorNote: '适合查公开资料、看文章与访问官方网站',
        },
      ],
      troubleshootTitle: '日常选择原则',
      troubleshootSteps: [
        '每天都要用的核心工具装独立 App；低频生活服务优先搜官方小程序。',
        '别人发来的网址链接直接点开就是网页，无需为此专门下载客户端。',
      ],
    },
    {
      kind: 'interactive-tabs',
      title: '办同一件事，三种入口的实际表现',
      lead: '它们在打开步骤、账号登录和退出后的后台状态上各有侧重。',
      tabs: [
        {
          id: 'mode-miniapp',
          buttonLabel: '微信小程序',
          headerTitle: '微信内下拉或扫码即用',
          badgeText: '免安装',
          icon: 'message',
          tone: 'emerald',
          rows: [
            {
              label: '打开步骤',
              value: '微信首页下拉、顶部搜一搜名称，或线下直接扫圆形小程序码。',
            },
            {
              label: '账号与支付',
              value: '可直接调用微信登录与支付，省去重新注册账号和记密码的步骤。',
            },
            {
              label: '退出之后',
              value: '点右上角圆圈关闭即可，不在手机桌面留图标，也不会常驻系统后台。',
            },
          ],
        },
        {
          id: 'mode-app',
          buttonLabel: '独立 App',
          headerTitle: '应用商店下载安装',
          badgeText: '占空间较大',
          icon: 'smartphone',
          tone: 'amber',
          rows: [
            {
              label: '打开步骤',
              value: '先去手机自带“应用市场 / App Store”下载安装，之后点击桌面图标进入。',
            },
            {
              label: '适用场景',
              value: '适合视频通话、修图剪辑、大型游戏、离线导航及需要实时通知的软件。',
            },
            {
              label: '使用代价',
              value: '安装包加缓存常占几百 MB 到数 GB，装太多容易让桌面杂乱、通知栏变吵。',
            },
          ],
        },
        {
          id: 'mode-web',
          buttonLabel: '浏览器网页',
          headerTitle: '输入网址或点击链接',
          badgeText: '跨设备通用',
          icon: 'globe',
          tone: 'sky',
          rows: [
            {
              label: '打开步骤',
              value: '在系统浏览器、Edge、夸克或聊天窗口里直接点开网址链接。',
            },
            {
              label: '适用场景',
              value: '不挑手机品牌也不挑电脑系统，有网就能阅读（本指南就是纯网页）。',
            },
            {
              label: '收藏方式',
              value: '经常访问的网页可添加浏览器书签，或点“添加到主屏幕”生成快捷方式。',
            },
          ],
        },
      ],
      takeaway: '遇到停车缴费、景区购票、餐厅点单，先用微信扫一扫或搜小程序最省时间。',
    },
    {
      kind: 'comparison',
      title: '为什么看网页时总提示“打开 App 阅读全文”？',
      lead: '这不是手机故障或系统要求，而是平台推广自家客户端的策略。',
      left: {
        title: '网页与小程序',
        tag: '对用户更轻便',
        icon: 'globe',
        tone: 'emerald',
        coreLabel: '权限边界',
        coreValue: '受浏览器和宿主软件严格限制',
        points: [
          '关闭页面后无法在系统后台自行唤醒',
          '不能随意往手机通知栏发送推广弹窗',
          '几乎不占用机身固定存储空间',
        ],
      },
      right: {
        title: '独立 App',
        tag: '平台更想推广',
        icon: 'smartphone',
        tone: 'amber',
        coreLabel: '平台诉求',
        coreValue: '留在用户桌面上才能提升打开频次',
        points: [
          '占据桌面入口并可推送日常活动提醒',
          '能获取更完整的设备状态与系统权限',
          '偶尔查一条资料时无需顺手下载安装',
        ],
      },
    },
    {
      kind: 'data-meter',
      title: '手机空间账本：三种方式分别占多少存储？',
      lead: '很多手机提示空间不足，往往是积攒了几十个半年才用一次的软件。',
      unitTitle: '单个服务占用的手机存储空间量级：',
      unitHint: '横条越短越省手机空间',
      items: [
        {
          label: '浏览普通图文网页',
          usageText: '约 1 ~ 5 MB',
          percent: 8,
          icon: 'globe',
          tone: 'emerald',
        },
        {
          label: '打开一个常用小程序',
          usageText: '约 5 ~ 30 MB',
          percent: 20,
          icon: 'message',
          tone: 'sky',
        },
        {
          label: '安装普通工具或银行 App',
          usageText: '约 200 ~ 600 MB',
          percent: 56,
          icon: 'smartphone',
          tone: 'amber',
        },
        {
          label: '大型社交或购物 App（含长期缓存）',
          usageText: '常达 2 ~ 15 GB',
          percent: 100,
          icon: 'film',
          tone: 'rose',
        },
      ],
      footnote: '清理建议：翻看桌面后面几页，把半年没打开过的低频软件卸载掉，需要时改搜小程序即可。',
    },
    {
      kind: 'summary',
      title: '第 02 期核心备忘',
      lead: '按使用频率选入口，手机保持清爽好找。',
      points: [
        {
          title: '高频装 App，低频搜小程序，查资料看网页',
          detail: '天天用的主力工具装独立软件；挂号、点餐、寄快递、缴费直接在微信或支付宝里用小程序。',
        },
        {
          title: '网页提示“打开 App 看全文”可按需忽略',
          detail: '临时看一篇文章不必专门下载几百 MB 的客户端，点“继续浏览”或换一条搜索结果即可。',
        },
        {
          title: '定期卸载单次使用后闲置的软件',
          detail: '景点购票、某次活动或办卡时顺手装的软件卸载后不影响原有账户，却能立刻腾出机身空间。',
        },
      ],
    },
  ],
};
