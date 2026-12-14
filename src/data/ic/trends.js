export default {
  key: 'trends',
  eyebrow: 'TECH TRENDS',
  title: '摩尔定律放缓之后',
  desc: '制程继续微缩越来越贵，产业把增长押在架构、封装、材料与工具上。下面八个方向，决定了未来五到十年芯片工程师的机会分布。',
  stats: [
    { value: '8 个', label: '关键趋势' },
    { value: '3 条', label: '主线' },
    { value: '5-10 年', label: '机会窗口' }
  ],
  sections: [
    {
      type: 'cards',
      cols: 2,
      eyebrow: 'Eight Trends',
      title: '八个值得长期关注的方向',
      desc: '趋势不是新闻标题，而是“哪类岗位会变多、哪类技能会贬值”。',
      items: [
        {
          tag: '封装',
          tagType: 'tag-indigo',
          title: 'Chiplet 与先进封装',
          desc: '把大芯片拆成良率更高的小芯粒，通过 2.5D/3D 封装与 UCIe 互连组合，成为延续性能增长的主流路线。',
          meta: ['UCIe', 'TSV', '2.5D/3D']
        },
        {
          tag: '器件',
          tagType: 'tag-violet',
          title: 'GAA 与 CFET 新结构',
          desc: 'FinFET 之后，环绕栅极与互补场效应晶体管继续微缩，器件建模与工艺整合的人才需求上升。',
          meta: ['GAA', 'CFET', 'TCAD']
        },
        {
          tag: '存储',
          tagType: 'tag-cyan',
          title: '存算一体与 HBM',
          desc: '算力被内存带宽卡住，HBM 与近存/存内计算成为重点，电路与架构协同设计更值钱。',
          meta: ['HBM', '近存计算', 'CIM']
        },
        {
          tag: '互连',
          tagType: 'tag-green',
          title: '硅光与光互连',
          desc: '电互连的功耗与带宽逼近极限，硅光模块与光互连在数据中心内部加速落地。',
          meta: ['硅光', '光模块', 'CPO']
        },
        {
          tag: '工具',
          tagType: 'tag-amber',
          title: '开源 EDA 与 RISC-V',
          desc: 'OpenROAD、Yosys 与开源 PDK 降低了流片门槛，RISC-V 让指令集与 SoC 设计更加开放。',
          meta: ['OpenROAD', 'Yosys', 'RISC-V']
        },
        {
          tag: 'AI',
          tagType: 'tag-rose',
          title: 'AI for EDA',
          desc: '用机器学习做布局、参数调优与验证激励生成，EDA 公司正在把 AI 变成下一代工具的底座。',
          meta: ['强化学习', '参数优化', '验证']
        },
        {
          tag: '汽车',
          tagType: 'tag-blue',
          title: '汽车与功率半导体',
          desc: '电动化与智能化带动 MCU、SiC、IGBT 与座舱芯片需求，车规认证与功能安全成为硬门槛。',
          meta: ['SiC', 'AEC-Q100', '功能安全']
        },
        {
          tag: '供应链',
          tagType: 'tag-slate',
          title: '国产替代与供应链重构',
          desc: '设备、材料、EDA、IP 的自主化持续推进，国内芯片公司数量与岗位同步增长。',
          meta: ['国产 EDA', '设备材料', 'IP']
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Opportunity Map',
      title: '趋势对应哪些岗位',
      desc: '把趋势翻译成岗位，才知道现在该补什么。',
      columns: ['趋势', '时间窗', '直接受益岗位', '需要补的能力'],
      rows: [
        ['Chiplet / 先进封装', '已在发生', '封装设计、SI/PI、架构', '互连建模、热与应力'],
        ['GAA / CFET', '3-5 年', '器件工程师、工艺整合', '半导体物理、TCAD'],
        ['存算一体 / HBM', '3-8 年', '存储电路、架构、验证', '存储阵列、带宽建模'],
        ['硅光 / 光互连', '3-8 年', '硅光设计、光模块', '光学、射频、封装'],
        ['开源 EDA / RISC-V', '持续', 'EDA 软件、SoC 设计', 'C++、编译器、Verilog'],
        ['AI for EDA', '2-5 年', 'EDA 算法、工具开发', '机器学习、图算法、优化'],
        ['汽车 / 功率', '持续', '车规设计、功率器件、测试', '可靠性、功能安全'],
        ['国产替代', '持续', '全链条岗位', '工程落地与供应链理解']
      ]
    },
    {
      type: 'note',
      text: '判断一个趋势是否值得投入，看三件事：是否有真实产品在出货、是否在持续招人、是否需要长期经验积累。只有新闻热度、没有量产与招聘的方向，谨慎投入。'
    }
  ]
}
