import { LessonDeck } from '../types';

export const day04Lesson: LessonDeck = {
  day: 4,
  slug: 'day-04',
  stage: 'basics',
  title: '广告弹窗与系统提示怎么分辨',
  subtitle: '识别网页里伪装成系统警告的推广弹窗',
  readingMinutes: 2,
  slides: [
    {
      kind: 'cover',
      badge: '第 04 期',
      stageLabel: '网络与终端基础',
      title: '广告弹窗与系统提示怎么分辨',
      subtitle: '看穿网页里伪装成系统警告的诱导广告，避免误装杂牌清理软件。',
      sections: [
        '真系统提示与伪装网页广告的核心区别',
        '最常碰到的三类伪装警告弹窗',
        '为什么多装第三方清理软件反而更卡',
        '误点下载或已装上杂牌工具的处理步骤',
      ],
    },
    {
      kind: 'comparison',
      title: '真系统提示与伪装网页广告，核心差在哪？',
      lead: '看它出现在什么地方、让你做什么动作，一秒就能分清真假。',
      left: {
        title: '真正的手机系统提示',
        tag: '官方内置',
        icon: 'smartphone',
        tone: 'emerald',
        coreLabel: '界面与跳转方向',
        coreValue: '样式朴素统一，只引导进入系统“设置”',
        points: [
          '无红色闪烁动画，也不会配倒计时读秒',
          '文字客观平实，只说明剩余存储容量',
          '绝不会让你下载安装任何外部软件',
        ],
      },
      right: {
        title: '伪装的网页诱导广告',
        tag: '商业推广',
        icon: 'alert',
        tone: 'amber',
        coreLabel: '界面与跳转方向',
        coreValue: '藏在网页或文章里，点哪都会触发下载',
        points: [
          '常带刺眼红字、扫描进度条或手机震动',
          '边角常有极浅的“广告”小字或假关闭键',
          '点下“立即清理”就会下载陌生安装包',
        ],
      },
    },
    {
      kind: 'interactive-tabs',
      title: '最常碰到的三类伪装警告弹窗',
      lead: '无论是提示垃圾已满还是发现风险，目的都是诱导你装软件。',
      tabs: [
        {
          id: 'popup-clean',
          buttonLabel: '内存不足警告',
          headerTitle: '提示“垃圾已满 99%”',
          badgeText: '高频诱导',
          icon: 'alert',
          tone: 'amber',
          rows: [
            {
              label: '常出现位置',
              value: '文章底部、免费小说翻页处或短视频信息流中间。',
            },
            {
              label: '识别特征',
              value: '配有动态旋转扫描圈和醒目的“一键加速 / 立即清理”按钮。',
            },
            {
              label: '处理方式',
              value: '别点弹窗里的假叉号，直接按手机返回键或关掉当前网页。',
            },
          ],
        },
        {
          id: 'popup-virus',
          buttonLabel: '谎称发现风险',
          headerTitle: '提示“检测到高危风险”',
          badgeText: '制造紧张',
          icon: 'shield',
          tone: 'sky',
          rows: [
            {
              label: '常出现位置',
              value: '点开陌生外部链接、非正规影视网页或资源下载站时弹出。',
            },
            {
              label: '识别特征',
              value: '常调用网页震动接口让手机抖一下，并显示几十秒倒计时。',
            },
            {
              label: '处理方式',
              value: '直接关闭整个浏览器标签页；排查安全只用手机自带管家。',
            },
          ],
        },
        {
          id: 'popup-tool',
          buttonLabel: '省电与连网神器',
          headerTitle: '提示“免费连网 / 修复电池”',
          badgeText: '连环安装',
          icon: 'wifi',
          tone: 'emerald',
          rows: [
            {
              label: '常出现位置',
              value: '杂牌天气日历插件、小游戏开屏页或锁屏充电提示框。',
            },
            {
              label: '识别特征',
              value: '宣称能修复电池寿命或免密连周边无线网，装完一个又推一个。',
            },
            {
              label: '处理方式',
              value: '电池物理老化无法靠软件修复，连网只用系统自带 Wi-Fi 设置。',
            },
          ],
        },
      ],
      takeaway: '网页被系统沙盒严格隔离，根本读不到你手机剩多少内存，页面上的数字全是固定假图。',
    },
    {
      kind: 'data-meter',
      title: '为什么多装“清理大师”反而让手机更卡？',
      lead: '主流手机出厂都已内置官方清理工具，额外安装的清理软件本身就在占资源。',
      unitTitle: '杂牌清理工具装进手机后的常见额外负担：',
      unitHint: '横条越长对手机负担越重',
      items: [
        {
          label: '常驻后台与互相唤醒占运行内存',
          usageText: '常占 300 ~ 800 MB',
          percent: 90,
          icon: 'cpu',
          tone: 'rose',
        },
        {
          label: '频繁扫描与弹窗额外消耗电量',
          usageText: '日均多耗电 8% ~ 15%',
          percent: 70,
          icon: 'alert',
          tone: 'amber',
        },
        {
          label: '通知栏与锁屏夹带推广弹窗',
          usageText: '每天弹出数次至十几次',
          percent: 55,
          icon: 'message',
          tone: 'sky',
        },
        {
          label: '手机出厂自带“设置 / 手机管家”',
          usageText: '零额外负担 · 无需安装',
          percent: 8,
          icon: 'shield',
          tone: 'emerald',
        },
      ],
      footnote: '安卓手机认准出厂自带的唯一“手机管家”；苹果 iPhone 无需任何清理软件，直接在设置里管理储存空间。',
    },
    {
      kind: 'pipeline',
      title: '误点或装上杂牌软件，按三步处理',
      lead: '点中弹窗本身不会立刻扣费，拦住安装或及时卸载即可。',
      nodes: [
        {
          title: '第一步：弹安装确认框时点取消',
          role: '下完安装包后系统都会弹确认框，点“取消”并删除安装包',
          icon: 'shield',
          tone: 'emerald',
          indicatorNote: '设置里可关掉浏览器的未知应用安装权',
        },
        {
          title: '第二步：长按桌面陌生图标卸载',
          role: '若桌面多出“XX清理王 / XX省电专家”，长按图标直接卸载',
          icon: 'smartphone',
          tone: 'sky',
          indicatorNote: '遇挽留界面看清小字，别点“继续使用”',
        },
        {
          title: '第三步：进系统应用列表查残留',
          role: '打开“设置 → 应用管理”按安装时间排序，删掉刚装的陌生软件',
          icon: 'cpu',
          tone: 'neutral',
          indicatorNote: '系统自带功能无法卸载，不必担心误删',
        },
      ],
      troubleshootTitle: '日常防误装两个小设置',
      troubleshootSteps: [
        '在“设置 → 应用权限”中关闭常用浏览器的“安装未知应用”开关。',
        '装软件只去手机自带的“应用市场 / App Store”，不从网页下载。',
      ],
    },
    {
      kind: 'summary',
      title: '第 04 期核心备忘',
      lead: '看清来源与动作，从此不再被网页警告吓到。',
      points: [
        {
          title: '网页查不到手机内存，页面里的警告全是广告图',
          detail: '浏览网页或看文章中途跳出的“内存已满 99%”“发现高危风险”均属商业推广，直接返回或关闭页面即可。',
        },
        {
          title: '真系统提示只进系统设置，绝不让你下载新软件',
          detail: '凡是弹窗里带着“立即下载 / 一键清理加速”按钮的，一律不是手机系统发出的真实通知。',
        },
        {
          title: '清理手机只用出厂自带工具，误装杂牌按安装时间卸载',
          detail: '第三方清理软件常驻后台反而耗电占内存；若不小心装上，进系统“设置 → 应用管理”即可彻底删净。',
        },
      ],
    },
  ],
};
