import { LessonDeck } from '../types';

export const day03Lesson: LessonDeck = {
  day: 3,
  slug: 'day-03',
  stage: 'basics',
  title: '运行内存（RAM）和存储空间（ROM）别再混淆',
  subtitle: '手机提示“空间不足”时，真正该清理的是什么',
  readingMinutes: 2,
  slides: [
    {
      kind: 'cover',
      badge: '第 03 期',
      stageLabel: '网络与终端基础',
      title: '运行内存（RAM）和存储空间（ROM）别再混淆',
      subtitle: '看懂配置单上的 12GB + 256GB，分清手机卡顿与空间已满的真正原因。',
      sections: [
        '12GB + 256GB 各自管什么',
        '后台重进、空间不足与内存扩展的区别',
        '手机存储空间主要被哪些内容占满',
        '不丢照片与聊天记录的三步清理顺序',
      ],
    },
    {
      kind: 'comparison',
      title: '配置单上的 12GB + 256GB 分别管什么？',
      lead: '买手机常看到的两个容量数字，负责的是完全不同的两件事。',
      left: {
        title: '运行内存 RAM',
        tag: '管后台多开',
        icon: 'cpu',
        tone: 'sky',
        coreLabel: '常见规格与特点',
        coreValue: '常见 8GB ~ 16GB，重启即清空',
        points: [
          '只装当前打开和后台挂着的软件',
          '不够用时切回软件会重新加载',
          '删相册照片不会增加运行内存',
        ],
      },
      right: {
        title: '存储空间 ROM',
        tag: '管长期存放',
        icon: 'smartphone',
        tone: 'emerald',
        coreLabel: '常见规格与特点',
        coreValue: '常见 256GB ~ 512GB，断电不丢失',
        points: [
          '长期存放照片视频、软件和聊天记录',
          '装满后无法拍照或安装更新软件',
          '剩余过少时手机读写也会明显变慢',
        ],
      },
    },
    {
      kind: 'interactive-tabs',
      title: '三种常见现象：分清问题出在哪一边',
      lead: '提示空间已满、切换软件重进和内存扩展，背后的机制和处理办法各不相同。',
      tabs: [
        {
          id: 'symptom-storage',
          buttonLabel: '提示空间满',
          headerTitle: '机身存储快装满了',
          badgeText: 'ROM 告急',
          icon: 'alert',
          tone: 'amber',
          rows: [
            {
              label: '典型表现',
              value: '系统弹出“存储空间不足”，微信收不到图片文件，相机无法录制视频。',
            },
            {
              label: '真正原因',
              value: '长期攒下的视频照片、微信群聊缓存和几十个大型软件把机身容量塞满了。',
            },
            {
              label: '有效做法',
              value: '进系统设置看“存储空间”占用排行，清理软件缓存、删废片并卸载闲置软件。',
            },
          ],
        },
        {
          id: 'symptom-ram',
          buttonLabel: '后台总重进',
          headerTitle: '运行内存周转吃紧',
          badgeText: 'RAM 吃紧',
          icon: 'cpu',
          tone: 'sky',
          rows: [
            {
              label: '典型表现',
              value: '从微信切去浏览器查个词，切回微信时重新出现启动画面，刚才看的页面退出了。',
            },
            {
              label: '真正原因',
              value: '同时挂着的大型软件超出了运行内存上限，系统自动关掉了靠前的后台程序。',
            },
            {
              label: '有效做法',
              value: '上滑划掉暂时不用的大型游戏或视频软件；很久没关机时重启一次即可释放。',
            },
          ],
        },
        {
          id: 'symptom-virtual',
          buttonLabel: '内存扩展',
          headerTitle: '借用存储临时救急',
          badgeText: '辅助功能',
          icon: 'check',
          tone: 'emerald',
          rows: [
            {
              label: '功能原理',
              value: '手机设置里的“+4GB / +8GB 内存扩展”，是划出一块存储空间临时充当运行内存。',
            },
            {
              label: '实际效果',
              value: '机身存储的读写速度远慢于真正的运行内存，只能减少后台重进，不会让旧机变快。',
            },
            {
              label: '开关建议',
              value: '存储空间充裕时保持默认即可；若机身存储已经告急，建议关闭以留出存照片的地方。',
            },
          ],
        },
      ],
      takeaway: '上滑划掉后台软件卡片只能释放运行内存，无法给手机腾出存照片的存储空间。',
    },
    {
      kind: 'data-meter',
      title: '手机里的 256GB 存储空间，主要被谁占了？',
      lead: '通讯录、短信和普通文档占空间极小，真正占大头的是视频和长期缓存。',
      unitTitle: '常见内容占用的机身存储量级：',
      unitHint: '横条越长占存储越多',
      items: [
        {
          label: '微信群聊图片与视频缓存',
          usageText: '常占 30 ~ 100 GB',
          percent: 100,
          icon: 'message',
          tone: 'rose',
        },
        {
          label: '相册高清视频与大量原图',
          usageText: '常占 20 ~ 80 GB',
          percent: 76,
          icon: 'film',
          tone: 'amber',
        },
        {
          label: '手机系统与基础运行文件',
          usageText: '固定占 20 ~ 35 GB',
          percent: 36,
          icon: 'cpu',
          tone: 'sky',
        },
        {
          label: '通讯录、短信与文字备忘',
          usageText: '不足 0.1 GB',
          percent: 8,
          icon: 'smartphone',
          tone: 'emerald',
        },
      ],
      footnote: '实用提醒：清理存储不用一条条删短信，优先进“微信 → 我 → 设置 → 通用 → 存储空间”清理缓存。',
    },
    {
      kind: 'pipeline',
      title: '提示存储空间不足，按这三步安全清理',
      lead: '先清临时缓存再动个人文件，避免误删重要聊天记录和照片。',
      nodes: [
        {
          title: '第一步：清理软件缓存',
          role: '进微信和视频软件的存储设置，只点“清理缓存”，不动聊天记录',
          icon: 'message',
          tone: 'emerald',
          indicatorNote: '不丢账号与对话，常能立刻腾出数 GB',
        },
        {
          title: '第二步：卸载低频软件与废片',
          role: '卸载半年未用的软件，进相册删掉拍糊或重复的长视频',
          icon: 'film',
          tone: 'sky',
          indicatorNote: '删完记得清空相册“最近删除”才生效',
        },
        {
          title: '第三步：旧视频拷入电脑备份',
          role: '用数据线把往年大体积视频拷进电脑或移动硬盘，再删机身原片',
          icon: 'cable',
          tone: 'neutral',
          indicatorNote: '确认电脑能正常播放后再删手机原文件',
        },
      ],
      troubleshootTitle: '换新手机的容量选购参考',
      troubleshootSteps: [
        '运行内存（前一个数）选 12GB 起步，多开日常软件不易重新加载。',
        '存储空间（后一个数）选 256GB 起步；常拍视频或微信群多直接选 512GB。',
      ],
    },
    {
      kind: 'summary',
      title: '第 03 期核心备忘',
      lead: '分清运行内存和存储空间，日常清理与换新机都能一步到位。',
      points: [
        {
          title: '前一个数管后台多开，后一个数管存多少文件',
          detail: '12GB + 256GB 中，12GB 是运行内存（RAM），重启即清空；256GB 是存储空间（ROM），照片、软件和聊天记录都存在这里。',
        },
        {
          title: '提示“空间不足”清缓存和视频，划掉后台没用',
          detail: '上滑关闭后台只释放运行内存；存储告急时，优先清理微信缓存、卸载闲置软件，并清空相册“最近删除”。',
        },
        {
          title: '选新机优先买够存储空间，256GB 起步更耐用',
          detail: '手机存储无法后期加装，日常使用选 12GB + 256GB，平时喜欢拍长视频或微信群多建议一步到位选 512GB。',
        },
      ],
    },
  ],
};
