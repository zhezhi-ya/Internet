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
      badge: '第 01 期 · 网络与终端基础',
      title: 'Wi-Fi、宽带与移动流量：手机上网到底怎么算？',
      subtitle: '搞清家里无线网和手机卡流量的两条通路，在家不用再小心翼翼省流量。',
      visualPair: {
        leftLabel: '家里 Wi-Fi',
        leftSub: '固定宽带包月',
        leftIcon: 'wifi',
        rightLabel: '移动数据 5G',
        rightSub: '手机卡套餐计费',
        rightIcon: 'signal',
      },
      questions: [
        '手机连着 Wi-Fi 时，还需要手动关掉“移动数据”吗？',
        '家里墙角的光猫和路由器分别管什么？',
        '出门在外，1GB 手机流量到底经不经用？',
      ],
    },
    {
      kind: 'comparison',
      title: '两条上网通路：固定水管 vs 随身水壶',
      lead: '手机上网靠两种独立线路，计费互不相干。',
      left: {
        title: '家庭 Wi-Fi',
        tag: '室内不限流量',
        icon: 'wifi',
        tone: 'emerald',
        metaphorTitle: '生活类比',
        metaphorDetail: '家里包月自来水管道',
        points: [
          '通过入户光纤连接宽带网络',
          '只要宽带没欠费，看整天高清也不加钱',
          '主要覆盖家里客厅和房间范围',
        ],
      },
      right: {
        title: '移动流量（4G / 5G）',
        tag: '按套餐额度算',
        icon: 'signal',
        tone: 'amber',
        metaphorTitle: '生活类比',
        metaphorDetail: '出门随身背的定量水壶',
        points: [
          '连接路边与楼顶的运营商基站',
          '每月有固定额度，超额会限速或扣费',
          '只要有手机信号的地方都能使用',
        ],
      },
    },
    {
      kind: 'phone-spotlight',
      title: '看懂右上角：手机会自动选“更省钱”的那条路',
      lead: '点下方三个日常场景，观察手机实际走哪条网络通道。',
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
            '只要右上角出现扇形 Wi-Fi 图标，哪怕旁边的 5G 开关亮着，数据也全部优先走免费家庭宽带。',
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
            '离开路由器覆盖范围后，手机无缝切换至移动基站，此时微信扫码、导航和刷视频才开始消耗套餐流量。',
        },
        {
          id: 'home-data-off',
          buttonLabel: '习惯手动关掉移动数据',
          wifiConnected: true,
          signalBars: 4,
          networkLabel: '关闭',
          activeChannel: 'wifi',
          statusTitle: '只靠 Wi-Fi 上网，出门会直接断网',
          statusNote:
            '在家效果和第一种完全一样，但缺点是走出家门坐公交、买菜扫码时忘了打开，手机会一直提示无网络。',
        },
      ],
      takeaway: '日常完全不用每天手动开关移动数据，进家门看一眼右上角有扇形图标即可。',
    },
    {
      kind: 'pipeline',
      title: '家里的网络接力赛：光纤 -> 光猫 -> 路由器',
      lead: '家里突然断网时，按顺序看这三个环节就能判断问题出在哪。',
      nodes: [
        {
          title: '入户光纤',
          role: '运营商拉进弱电箱的细玻璃丝，负责把外部网络信号送进家门',
          icon: 'cable',
          tone: 'sky',
          indicatorNote: '注意别大幅度弯折细白线',
        },
        {
          title: '光猫（调制解调器）',
          role: '把光信号翻译成电脑和路由器能看懂的电信号',
          icon: 'cpu',
          tone: 'neutral',
          indicatorNote: '亮红灯（LOS）说明外线故障',
        },
        {
          title: '无线路由器',
          role: '把有线网络变成空气里的 Wi-Fi，让手机和平板隔空连网',
          icon: 'router',
          tone: 'emerald',
          indicatorNote: '插网线要插进蓝/黄标 WAN 口',
        },
      ],
      troubleshootTitle: '家庭断网 30 秒排查顺序',
      troubleshootSteps: [
        '先看光猫上有没有闪红灯：亮红灯直接拨打运营商报修，自己重启无效。',
        '光猫全绿但搜不到 Wi-Fi：拔掉路由器电源等 10 秒再插上，等待 1 分钟重连。',
      ],
    },
    {
      kind: 'data-meter',
      title: '出门在外，1GB 手机流量到底有多大？',
      lead: '文字和图片极其省流量，真正吃流量的是持续加载的高清视频。',
      unitTitle: '消耗 1GB（1024 MB）流量大致可用：',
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
      footnote: '实用习惯：微信聊天、地图导航放心用流量；追剧或下载大软件尽量留到连上 Wi-Fi 时再点。',
    },
    {
      kind: 'quiz',
      title: '动手确认一下：这种情况扣流量吗？',
      scenario:
        '周六晚上回到家，手机顶栏同时亮着【扇形 Wi-Fi 图标】和【5G】标志，移动数据开关一直没关。这时你点开视频软件缓存一部 2GB 的高清电影，请问会不会消耗手机卡流量？',
      options: [
        {
          id: 'opt-a',
          label: '会扣一半，因为移动数据开关还亮着',
          isCorrect: false,
          feedback:
            '不会扣流量的。开关亮着只代表“允许出门后自动切换”，只要连着正常的家庭 Wi-Fi，所有下载都会优先走家里宽带。',
        },
        {
          id: 'opt-b',
          label: '不会扣手机流量，全程走家里宽带',
          isCorrect: true,
          feedback:
            '判断正确。手机系统默认 Wi-Fi 优先级高于移动网络，看见顶栏有扇形 Wi-Fi 图标就可以安心下载或看剧。',
        },
        {
          id: 'opt-c',
          label: '必须先打开飞行模式再连 Wi-Fi 才安全',
          isCorrect: false,
          feedback:
            '没必要开飞行模式，开启飞行模式反而会让别人打不进你的普通电话和短信验证码。保持正常开机连 Wi-Fi 即可。',
        },
      ],
    },
    {
      kind: 'summary',
      title: '第 01 期核心备忘',
      lead: '记住这三条，家里宽带和手机流量就不会再算糊涂。',
      points: [
        {
          title: '有扇形 Wi-Fi 图标就放心看',
          detail: '连接正常 Wi-Fi 时手机默认优先走家庭宽带，不需要反复手动关闭移动数据开关。',
        },
        {
          title: '光猫红灯找客服，路由器卡顿先断电重启',
          detail: '入户先经过光猫再进路由器；光猫 LOS 亮红灯属于外线问题，路由器偶发断流重启即可恢复。',
        },
        {
          title: '出门导航扫码几乎不费流量，长视频留回家下载',
          detail: '日常文字聊天和支付扫码只占几 MB，只有高清长视频和软件大更新需要留意套餐余量。',
        },
      ],
    },
  ],
};
