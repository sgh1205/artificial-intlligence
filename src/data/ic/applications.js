export default {
  key: 'applications',
  eyebrow: 'APPLICATIONS',
  title: '芯片最终去往哪里',
  desc: '选行业比选岗位更早一步。不同应用对芯片的要求差异极大：手机看能效，汽车看可靠，算力芯片看带宽，工业看生命周期。',
  stats: [
    { value: '10 类', label: '主要应用' },
    { value: '4 类', label: '芯片形态' },
    { value: '5 个', label: '关键指标' }
  ],
  sections: [
    {
      type: 'cards',
      cols: 3,
      eyebrow: 'Ten Industries',
      title: '十个主要应用方向',
      desc: '每个方向后面都对应一组真实的岗位与技能偏好。',
      items: [
        {
          tag: '消费电子',
          tagType: 'tag-indigo',
          title: '手机与可穿戴 SoC',
          desc: '把 CPU、GPU、ISP、NPU、基带集成到一颗芯片，核心矛盾是性能与功耗的平衡。',
          meta: ['低功耗', 'SoC 集成', '先进工艺']
        },
        {
          tag: '算力',
          tagType: 'tag-violet',
          title: 'AI 加速器与 GPU',
          desc: '为矩阵计算设计专用数据通路与存储层次，追求峰值算力与带宽利用率。',
          meta: ['架构设计', 'HBM', 'Chiplet']
        },
        {
          tag: '汽车',
          tagType: 'tag-rose',
          title: '汽车电子与功率半导体',
          desc: '车规级 MCU、IGBT、SiC 与智能座舱芯片，强调宽温、可靠性与功能安全。',
          meta: ['车规 AEC-Q100', 'ISO 26262', 'SiC']
        },
        {
          tag: '通信',
          tagType: 'tag-cyan',
          title: '5G 基带与射频前端',
          desc: '高速 ADC/DAC、射频收发、功率放大器与滤波器，对噪声、线性度与匹配极敏感。',
          meta: ['RF', 'ADC/DAC', '毫米波']
        },
        {
          tag: '存储',
          tagType: 'tag-green',
          title: 'DRAM / NAND / 存算一体',
          desc: '存储阵列与外围电路协同设计，探索近存计算与存内计算来突破带宽瓶颈。',
          meta: ['存储单元', 'HBM', '近存计算']
        },
        {
          tag: '电源',
          tagType: 'tag-amber',
          title: '电源管理与模拟芯片',
          desc: 'DC-DC、LDO、电池管理、信号链，靠经验与器件理解取胜，产品生命周期长。',
          meta: ['Bandgap', 'DC-DC', '信号链']
        },
        {
          tag: '工业',
          tagType: 'tag-slate',
          title: '工业控制与传感器',
          desc: 'MCU、ADC、接口与 MEMS 传感器，要求长期供货、抗干扰与高可靠性。',
          meta: ['MCU', 'MEMS', '接口']
        },
        {
          tag: '医疗',
          tagType: 'tag-cyan',
          title: '医疗电子与生物芯片',
          desc: '低噪声模拟前端、植入式器件的超低功耗设计，以及微流控与传感阵列。',
          meta: ['低噪声', '超低功耗', '传感']
        },
        {
          tag: '航天',
          tagType: 'tag-indigo',
          title: '航天与抗辐照芯片',
          desc: '面对单粒子翻转与总剂量效应，需要特殊工艺、加固设计与冗余架构。',
          meta: ['抗辐照', '冗余', '可靠性']
        },
        {
          tag: '封装',
          tagType: 'tag-violet',
          title: 'Chiplet 与先进封装',
          desc: '把大芯片拆成小芯粒，用 2.5D/3D 封装与高速互连组合，延续系统级性能增长。',
          meta: ['2.5D/3D', 'UCIe', 'TSV']
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Requirements',
      title: '不同应用，考核指标完全不同',
      desc: '同样是“做芯片”，手机要省电，汽车要命硬，算力芯片要喂得饱。',
      columns: ['行业', '典型芯片', '第一指标', '岗位侧重'],
      rows: [
        ['手机', '应用处理器、电源管理', '能效比（性能/瓦）', '数字前端、低功耗、后端'],
        ['AI 算力', 'GPU、NPU、交换芯片', '带宽与利用率', '架构、数字设计、封装'],
        ['汽车', 'MCU、IGBT/SiC、座舱 SoC', '可靠性与功能安全', '车规设计、验证、功率器件'],
        ['通信', '基带、射频收发、光模块', '噪声、线性度、带宽', '射频/模拟、混合信号'],
        ['存储', 'DRAM、NAND、HBM', '密度、带宽、良率', '存储阵列、工艺、测试'],
        ['工业', 'MCU、ADC、接口芯片', '稳定性与供货周期', '模拟、混合信号、测试']
      ]
    },
    {
      type: 'note',
      text: '选行业时别只看热度：消费电子迭代快、压力大，但成长快；汽车与工业节奏慢，却更看重经验积累与可靠性设计能力。两种路径没有优劣，只有匹配。'
    }
  ]
}
