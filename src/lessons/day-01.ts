import { LessonDeck } from '../types';

export const day01Lesson: LessonDeck = {
  day: 1,
  slug: 'day-01',
  stage: 'basics',
  title: 'Wi-Fi、宽带与移动流量：手机上网到底怎么算？',
  subtitle: '在家放心刷视频，出门不乱花流量',
  readingMinutes: 2,
  slides: [
    {
      kind: 'cover',
      badge: '第 01 期',
      stageLabel: '网络与终端基础',
      title: 'Wi-Fi、宽带与移动流量：手机上网到底怎么算？',
      subtitle: '分清家里无线网和手机卡流量的计费边界。',
      sections: [
        '家庭 Wi-Fi 与移动流量的计费区别',
        '状态栏自动优先走宽带的规则',
        '光纤、光猫与路由器的分工排查',
        '出门在外 1GB 流量的实际耐用度',
      ],
    },
    {
      kind: 'comparison',
      title: '两条独立的上网线路：家庭 Wi-Fi 与移动流量',
      lead: '手机可以通过两种互相独立的通道连网，费用分开结算。',
      left: {
        title: '家庭 Wi-Fi',
        tag: '室内不限流量',
        icon: 'wifi',
        tone: 'emerald',
        coreLabel: '费用结算',
        coreValue: '走家里光纤宽带，按月或按年固定付费',
        points: [
          '由入户宽带和无线路由器提供信号',
          '只要宽带正常续费，看整天高清视频也不加钱',
          '覆盖范围通常在自家客厅和房间内',
        ],
      },
      right: {
        title: '移动流量（4G / 5G）',
        tag: '按套餐额度算',
        icon: 'signal',
        tone: 'amber',
        coreLabel: '费用结算',
        coreValue: '走手机 SIM 卡话费套餐，按 GB 额度计费',
        points: [
          '连接路边与楼顶的运营商基站收发数据',
          '每月有固定流量额度，超额后会限速或扣费',
          '只要有手机信号的地方都能随时连网',
        ],
      },
    },
    {
      kind: 'phone-spotlight',
      title: '看懂状态栏：手机会自动优先走宽带',
      lead: '同时开启 Wi-Fi 和移动数据时，系统会自动选择不扣手机流量的通道。',
      scenarios: [
        {
          id: 'home-both-on',
          buttonLabel: '在家（两个开关都开着）',
          wifiConnected: true,
          signalBars: 4,
          networkLabel: '5G',
          activeChannel: 'wifi',
          statusTitle: '当前全程走 Wi-Fi，不消耗手机流量',
          statusNote:
            '只要右上角出现扇形 Wi-Fi 图标，哪怕移动数据开关亮着，所有上网数据也默认优先走家庭宽带。',
        },
        {
          id: 'outside-5g',
          buttonLabel: '出门离开家',
          wifiConnected: false,
          signalBars: 4,
          networkLabel: '5G',
          activeChannel: 'cellular',
          statusTitle: '当前走 5G 移动流量（扇形图标消失）',
          statusNote:
            '离开家里路由器范围后，手机自动切换到基站信号，此时扫码、导航和看视频开始计入月度套餐。',
        },
        {
          id: 'home-data-off',
          buttonLabel: '手动关掉移动数据',
          wifiConnected: true,
          signalBars: 4,
          networkLabel: '关闭',
          activeChannel: 'wifi',
          statusTitle: '在家能用，但出门容易忘记重开而断网',
          statusNote:
            '在家省流量的效果和第一种完全一样，但走出家门买菜扫码时如果忘了打开，手机就会提示无网络。',
        },
      ],
      takeaway: '平时不需要反复开关移动数据，进家门看一眼右上角有扇形图标即可。',
    },
    {
      kind: 'pipeline',
      title: '入户网络的三个环节：光纤、光猫与路由器',
      lead: '家里突然断网时，按信号经过的顺序看一眼就能定位原因。',
      nodes: [
        {
          title: '入户光纤',
          role: '运营商拉进弱电箱的细光纤线，把外部互联网信号接入家中',
          icon: 'cable',
          tone: 'sky',
          indicatorNote: '整理弱电箱时别用力折弯细白线',
        },
        {
          title: '光猫（调制解调器）',
          role: '把光纤里的光信号转换成网线可以传输的电信号',
          icon: 'cpu',
          tone: 'neutral',
          indicatorNote: '亮红灯（LOS）代表外部线路故障',
        },
        {
          title: '无线路由器',
          role: '通过网线接在光猫后面，向各个房间发射无线 Wi-Fi 信号',
          icon: 'router',
          tone: 'emerald',
          indicatorNote: '主网线需插在蓝/黄标 WAN 接口',
        },
      ],
      troubleshootTitle: '家庭断网排查顺序',
      troubleshootSteps: [
        '先看光猫上有没有闪红灯：亮红灯直接拨打运营商电话报修，自己重启没用。',
        '光猫指示灯全绿但连不上 Wi-Fi：拔掉路由器电源等 10 秒再插回，等待 1 分钟恢复。',
      ],
    },
    {
      kind: 'data-meter',
      title: '出门在外，1GB 手机流量到底能用多久？',
      lead: '日常发消息和扫码占流量极小，持续播放高清视频才是流量大头。',
      unitTitle: '消耗 1GB（1024 MB）流量大致可用：',
      unitHint: '横条越长越省流量',
      items: [
        {
          label: '微信文字、语音与扫码',
          usageText: '约 2 万条',
          percent: 100,
          icon: 'message',
          tone: 'emerald',
        },
        {
          label: '在线听标准音质音乐',
          usageText: '约 15 小时',
          percent: 72,
          icon: 'music',
          tone: 'sky',
        },
        {
          label: '户外刷信息流短视频',
          usageText: '约 1.5 小时',
          percent: 32,
          icon: 'play',
          tone: 'amber',
        },
        {
          label: '在线看 1080P 高清剧集',
          usageText: '约 45 分钟',
          percent: 16,
          icon: 'film',
          tone: 'rose',
        },
      ],
      footnote: '实用习惯：微信聊天、地图导航放心用流量；长视频缓存或系统更新尽量留到连上 Wi-Fi 时进行。',
    },
    {
      kind: 'summary',
      title: '第 01 期核心备忘',
      lead: '理清这三点，家庭宽带和手机流量就不会算混。',
      points: [
        {
          title: '顶栏有扇形 Wi-Fi 图标就默认走宽带',
          detail: '连接正常 Wi-Fi 时手机优先使用家庭宽带，无需每天手动开关移动数据。',
        },
        {
          title: '光猫闪红灯找运营商，路由器卡顿先断电重启',
          detail: '入户先经光猫再到路由器；光猫 LOS 红灯属于外线故障，路由器偶发卡死断电重插即可恢复。',
        },
        {
          title: '出门扫码聊天几乎不费流量，高清长视频留回家下',
          detail: '文字消息和付款码每次仅几 KB 到几 MB，只有长时间看高清视频和更新大软件需要留意流量余量。',
        },
      ],
    },
  ],
};
