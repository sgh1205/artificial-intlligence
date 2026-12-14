export default {
  key: 'career',
  eyebrow: 'CAREERS',
  title: '芯片行业的岗位地图',
  desc: 'IC 岗位分工细、培养周期长，但路径清晰。数字方向岗位最多，模拟方向经验最值钱，EDA 与验证则是正在扩张的交叉地带。',
  stats: [
    { value: '10 类', label: '核心岗位' },
    { value: '9 项', label: '通用技能' },
    { value: '3 个', label: '城市群' }
  ],
  sections: [
    {
      type: 'cards',
      cols: 2,
      eyebrow: 'Ten Roles',
      title: '十类岗位与能力要求',
      desc: '薪资为校招参考区间，随城市、企业与学历浮动，仅用于建立量级认知。',
      items: [
        {
          tag: '需求最高',
          tagType: 'tag-indigo',
          title: '数字 IC 设计（RTL）',
          desc: '把规格写成可综合的 RTL，做模块划分、时钟复位、低功耗编码，并与验证和后端协作收敛。',
          meta: ['Verilog', '时序', '低功耗', '参考 25-40 万']
        },
        {
          tag: '需求最高',
          tagType: 'tag-indigo',
          title: '数字 IC 验证（DV）',
          desc: '搭建 UVM 环境、写测试与断言、做覆盖率收敛。项目里验证人力通常超过设计。',
          meta: ['SystemVerilog', 'UVM', '覆盖率', '参考 25-38 万']
        },
        {
          tag: '经验值钱',
          tagType: 'tag-amber',
          title: '模拟 IC 设计',
          desc: '设计运放、ADC/DAC、PLL、电源等电路，和噪声、失配、寄生参数长期打交道。',
          meta: ['Spectre', '噪声/匹配', '版图', '参考 28-45 万']
        },
        {
          tag: '门槛高',
          tagType: 'tag-rose',
          title: '射频 IC 设计',
          desc: '收发机、PA、LNA、滤波器与毫米波电路，对电磁场、匹配与测试设备要求高。',
          meta: ['RF', '电磁场', '毫米波', '参考 30-50 万']
        },
        {
          tag: '后端',
          tagType: 'tag-green',
          title: '版图与物理设计',
          desc: '做 Floorplan、布局、CTS、布线与 DRC/LVS，目标是在面积、时序、功耗之间收敛。',
          meta: ['Innovus', 'Tcl', 'DRC/LVS', '参考 22-35 万']
        },
        {
          tag: '测试',
          tagType: 'tag-cyan',
          title: 'DFT 工程师',
          desc: '插入扫描链、生成 ATPG 向量、做 MBIST 与覆盖率分析，连接设计与量产测试。',
          meta: ['DFT', 'ATPG', 'Tessent', '参考 22-35 万']
        },
        {
          tag: '制造',
          tagType: 'tag-slate',
          title: '封装与测试',
          desc: '负责封装选型、SI/PI 仿真、CP/FT 测试程序与良率分析，是芯片交付的最后一公里。',
          meta: ['封装', 'SI/PI', '良率', '参考 18-30 万']
        },
        {
          tag: '交叉',
          tagType: 'tag-violet',
          title: 'EDA 软件工程师',
          desc: '开发或优化 EDA 工具：布局布线算法、时序分析、验证引擎，需要算法与软件工程能力。',
          meta: ['C++', '算法', '编译/图论', '参考 25-45 万']
        },
        {
          tag: '工艺',
          tagType: 'tag-amber',
          title: '工艺 / 器件工程师',
          desc: '负责工艺整合、器件建模与良率提升，在晶圆厂与 IDM 工作，物理与材料背景更重要。',
          meta: ['半导体物理', 'TCAD', '良率', '参考 18-30 万']
        },
        {
          tag: '客户侧',
          tagType: 'tag-blue',
          title: 'FAE / 应用工程师',
          desc: '把芯片用进客户产品：参考设计、调试、问题定位，需要技术广度与沟通能力。',
          meta: ['系统调试', '沟通', '方案', '参考 18-28 万']
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Skill Map',
      title: '九项通用技能，怎么练',
      desc: '岗位不同，但这九项几乎都会用到。',
      columns: ['技能', '重要度', '练法'],
      rows: [
        ['Verilog / SystemVerilog', '极高', '写完就仿真，保证可综合、无 latch'],
        ['UVM / 验证方法学', '高（DV）', '给一个模块搭完整环境，跑到高覆盖率'],
        ['静态时序分析', '极高', '学会读时序报告，能修 setup/hold 违例'],
        ['Cadence / Synopsys 工具', '高', '用大学计划或实验室 license 做完整流程'],
        ['Tcl / Python 脚本', '高', '把重复操作写成脚本，提高调试效率'],
        ['Linux 与版本管理', '高', '命令行、Makefile、Git 是日常基础设施'],
        ['低功耗设计', '中高', '理解时钟门控、电源域与 UPF 流程'],
        ['版图与 DRC/LVS', '中（模拟高）', '画一个反相器版图并通过验证'],
        ['英语阅读', '高', '直接读 datasheet、协议与工具手册']
      ]
    },
    {
      type: 'steps',
      eyebrow: 'Timeline',
      title: '从大三到入职的节奏',
      desc: '芯片校招启动早，提前批往往在毕业前一年夏天就开始。',
      items: [
        {
          index: '01',
          title: '打基础 + 做项目',
          term: '大三上',
          goal: '有一个能讲清楚的 FPGA 项目',
          tasks: ['数电/模电', 'Verilog', 'FPGA 项目', '刷笔试基础题'],
          deliverable: 'GitHub 仓库 + 波形 + 设计说明'
        },
        {
          index: '02',
          title: '实习与提前批',
          term: '大三暑假',
          goal: '进入企业真实项目',
          tasks: ['投递实习', '准备简历', '面试项目细节', '学习企业工具链'],
          deliverable: '一段可写进简历的实习经历'
        },
        {
          index: '03',
          title: '校招与选择',
          term: '大四上',
          goal: '拿到匹配方向的 offer',
          tasks: ['提前批/正式批', '多轮技术面', '比较方向与团队', '谈薪'],
          deliverable: '明确方向与城市的选择'
        },
        {
          index: '04',
          title: '入职前三年',
          term: '毕业后',
          goal: '从模块执行者变成能负责子模块的人',
          tasks: ['熟悉流程', '独立负责模块', '积累调试经验', '补体系结构'],
          deliverable: '完整参与一次流片或量产项目'
        }
      ]
    },
    {
      type: 'note',
      text: '城市选择：上海（设计与外资）、深圳（SoC 与终端）、北京（CPU/GPU 与 EDA）、无锡与合肥（制造与封测）、西安与成都（设计与军工）是主要聚集地。薪资与生活成本需要一起看。'
    }
  ]
}
