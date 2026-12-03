import { LessonDeck } from '../types';

export const day06Lesson: LessonDeck = {
  day: 6,
  slug: 'day-06',
  stage: 'basics',
  title: '自动续费与免密支付管理',
  subtitle: '查询和关闭按月扣款的会员订阅服务',
  readingMinutes: 2,
  slides: [
    {
      kind: 'cover',
      badge: '第 06 期',
      stageLabel: '网络与终端基础',
      title: '自动续费与免密支付管理',
      subtitle: '查清手机里的按月扣费项目，随时关闭不再需要的会员与免密授权。',
      sections: [
        '自动续费与免密支付的区别',
        '三处常用扣费查询与关闭路径',
        '低价试用到期后的常见次月扣款额',
        '试用会员开通与退订的三步流程',
      ],
    },
    {
      kind: 'comparison',
      title: '自动续费与免密支付的区别',
      lead: '两者都不需要输密码，但触发扣款的条件与适用场景不同。',
      left: {
        title: '自动续费（订阅）',
        tag: '按周期扣',
        icon: 'film',
        tone: 'amber',
        coreLabel: '扣款触发条件',
        coreValue: '到固定日期自动扣下一期会员费',
        points: [
          '常见于视频、音乐、网盘与清理软件',
          '到期前一天自动从绑定渠道划扣',
          '卸载软件不会停止协议，仍会继续扣款',
        ],
      },
      right: {
        title: '免密支付（代扣）',
        tag: '按消费扣',
        icon: 'smartphone',
        tone: 'sky',
        coreLabel: '扣款触发条件',
        coreValue: '发生实际订单时免输密码直接结账',
        points: [
          '常见于乘车码、打车、外卖与网购平台',
          '不乘车不买东西时，平时不会主动扣钱',
          '不常去的购物平台建议顺手关闭免密',
        ],
      },
    },
    {
      kind: 'interactive-tabs',
      title: '三处常用扣费查询与关闭路径',
      lead: '扣费协议跟着支付渠道走，不确定在哪开通时把这三处都查一遍。',
      tabs: [
        {
          id: 'sub-wechat',
          buttonLabel: '微信支付',
          headerTitle: '微信自动续费与扣款服务',
          badgeText: '最常查',
          icon: 'message',
          tone: 'emerald',
          rows: [
            {
              label: '查询路径',
              value: '打开微信点“我 → 服务 → 钱包 → 支付设置 → 自动续费”。',
            },
            {
              label: '免密入口',
              value: '同一“支付设置”页面里点“免密支付”，可查乘车与购物授权。',
            },
            {
              label: '关闭生效',
              value: '点进不需要的项目选“关闭扣费服务”，当期会员仍可用到月底。',
            },
          ],
        },
        {
          id: 'sub-alipay',
          buttonLabel: '支付宝',
          headerTitle: '支付宝免密与自动扣款',
          badgeText: '统一查',
          icon: 'shield',
          tone: 'sky',
          rows: [
            {
              label: '查询路径',
              value: '打开支付宝点“我的 → 设置 → 支付设置 → 免密支付/自动扣款”。',
            },
            {
              label: '页面内容',
              value: '按月续费的会员和打车购物免密都在同一列表，签约时间一目了然。',
            },
            {
              label: '关闭方式',
              value: '点进陌生或停用的项目选“关闭服务”，解除后对方无法再发起划扣。',
            },
          ],
        },
        {
          id: 'sub-apple',
          buttonLabel: '苹果订阅',
          headerTitle: '苹果账户订阅管理',
          badgeText: '苹果机',
          icon: 'smartphone',
          tone: 'amber',
          rows: [
            {
              label: '查询路径',
              value: '苹果手机进“设置 → Apple 账户 → 订阅”查看所有项目。',
            },
            {
              label: '扣款特点',
              value: '经 App Store 开通的会员，必须在苹果系统“订阅”里点取消。',
            },
            {
              label: '防漏提醒',
              value: '7 天免费试用软件一经开通，若不打算续用，当下取消仍可试用到期。',
            },
          ],
        },
      ],
      takeaway: '卸载手机软件不等于取消自动续费，必须进支付设置或系统订阅关闭协议。',
    },
    {
      kind: 'data-meter',
      title: '低价试用到期后的常见次月扣款额',
      lead: '低价体验与免费试用常默认勾选续费，期满后自动按原价扣款。',
      unitTitle: '低价体验转正式续费的月费跨度：',
      unitHint: '首期体验对比次月原价',
      items: [
        {
          label: '清理修图工具周卡自动续订',
          usageText: '每周 28~68 元',
          percent: 96,
          icon: 'alert',
          tone: 'rose',
        },
        {
          label: '电视端大屏影视连续包月',
          usageText: '次月 35~50 元',
          percent: 65,
          icon: 'film',
          tone: 'amber',
        },
        {
          label: '手机视频网盘连续包月',
          usageText: '次月 20~30 元',
          percent: 42,
          icon: 'play',
          tone: 'sky',
        },
        {
          label: '首月 0.1 元或免费试用',
          usageText: '首期 0~0.1 元',
          percent: 8,
          icon: 'check',
          tone: 'emerald',
        },
      ],
      footnote: '部分工具软件用“7天免费试用”吸引开通，随后按周扣款，一年累计可达上千元，务必核对小字。',
    },
    {
      kind: 'pipeline',
      title: '试用会员开通与退订的三步流程',
      lead: '想用首月优惠看一部剧或传一次文件时，按这三步操作不会多花冤枉钱。',
      nodes: [
        {
          title: '第一步：付款前看清续费小字',
          role: '确认按钮下方是否写着“到期按每月 XX 元自动续费”',
          icon: 'alert',
          tone: 'sky',
          indicatorNote: '重点提防按周续费与默认勾选框',
        },
        {
          title: '第二步：开通当天顺手关续费',
          role: '付完首月优惠款后，立刻去微信、支付宝或苹果订阅关闭自动续费',
          icon: 'shield',
          tone: 'emerald',
          indicatorNote: '已买当月权益不受影响，照常能用',
        },
        {
          title: '第三步：停用软件前核对账单',
          role: '删软件前先查近两个月扣款记录，确认没有绑定的代扣协议再卸载',
          icon: 'check',
          tone: 'neutral',
          indicatorNote: '直接删桌面图标停不掉后台扣款',
        },
      ],
      troubleshootTitle: '发现不明扣款后的处理方法',
      troubleshootSteps: [
        '点开账单详情看清商户名称，先在支付设置里关闭续费协议。',
        '刚扣款且完全未使用会员权益时，可联系账单页商家客服协商退费。',
      ],
    },
    {
      kind: 'summary',
      title: '第 06 期核心备忘',
      lead: '管住支付渠道里的续费开关，优惠能享受到，钱也花得明明白白。',
      points: [
        {
          title: '卸载软件不等于取消自动续费',
          detail: '扣费协议签在微信、支付宝或苹果账户里，只删手机桌面软件图标，到期依然会照常扣款。',
        },
        {
          title: '低价体验开通当天即可关闭续费',
          detail: '首月 0.1 元或免费试用开通后，马上关闭自动续费，当期会员仍可用满，次月不会扣原价。',
        },
        {
          title: '不确定在哪签约时把三处都查一遍',
          detail: '定期检查微信支付设置、支付宝免密支付和苹果账户订阅列表，不再使用的项目随时关停。',
        },
      ],
    },
  ],
};
