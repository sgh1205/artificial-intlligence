export default {
  key: 'curriculum',
  eyebrow: 'CURRICULUM MAP',
  title: '从晶体管到系统，四年怎么排',
  desc: '集成电路是“物理 + 电路 + 设计 + 工具”的叠加学科。课程顺序错了，后面每一步都会变成背结论。这条主线按依赖关系排布，每一阶段都以一个能跑通的产出收尾。',
  stats: [
    { value: '4 阶段', label: '本科主线' },
    { value: '5 层', label: '知识结构' },
    { value: '9 门', label: '核心专业课' },
    { value: '3 条', label: '方向分流' }
  ],
  sections: [
    {
      type: 'steps',
      eyebrow: 'Four Years',
      title: '本科四年的依赖顺序',
      desc: '不要在大一就啃模电，也不要把 Verilog 拖到大四。每一阶段做不成产出，就回到上一阶段补基础。',
      items: [
        {
          index: '01',
          title: '数理与电路基础',
          term: '大一',
          goal: '能看懂并计算一个基本电路',
          tasks: ['高等数学', '线性代数', '大学物理（电磁）', '电路分析', 'C 语言'],
          deliverable: '用 LTspice 仿真 RC 充放电，并给出理论曲线与误差分析'
        },
        {
          index: '02',
          title: '模拟与数字基础',
          term: '大二',
          goal: '分清模拟与数字，能搭出能工作的电路',
          tasks: ['模拟电子技术', '数字电子技术', '信号与系统', '半导体物理', 'Verilog 入门'],
          deliverable: '在 FPGA 上实现数码管计时器，并用万用表测出各节点电压'
        },
        {
          index: '03',
          title: '专业核心',
          term: '大三',
          goal: '走通一次从 RTL 到版图的完整流程',
          tasks: ['数字集成电路设计', '模拟集成电路设计', '计算机体系结构', 'EDA 工具', '版图设计'],
          deliverable: '完成一个小模块的 RTL、验证、综合与版图，并做时序报告'
        },
        {
          index: '04',
          title: '方向深化',
          term: '大四',
          goal: '在一个方向上有能讲深的作品',
          tasks: ['SoC / 射频 / 功率 / 验证 / DFT 选修', '低功耗设计', '流片或 Tapeout 项目', '毕业设计'],
          deliverable: '可测试的芯片、完整 IP 验证环境或一次 Tiny Tapeout 流片'
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Five Layers',
      title: '五层知识结构',
      desc: '从下往上是被动约束，从上往下是设计目标。任何一层缺课，都会在后面的工具里变成“看不懂报错”。',
      columns: ['层级', '代表课程', '关键工具', '学完能做什么'],
      rows: [
        ['数理基础', '高数、线代、概率、大学物理、复变与场论', 'MATLAB、Python', '建立器件与电路的数学描述'],
        ['电路基础', '电路分析、模拟电子、数字电子、信号与系统', 'LTspice、Multisim、示波器', '分析并搭出基本功能电路'],
        ['器件与工艺', '半导体物理、微电子器件、集成电路工艺', 'Sentaurus、Cadence Virtuoso', '理解 MOS 器件与工艺约束'],
        ['芯片设计', '数字集成电路设计、模拟集成电路设计、Verilog、体系结构', 'Vivado、Design Compiler、Innovus、Spectre', '完成 RTL 到版图的设计流程'],
        ['系统与验证', 'SoC 设计、低功耗、DFT、封装测试、UVM', 'UVM、PrimeTime、Verdi', '交付可制造、可测试的设计']
      ]
    },
    {
      type: 'cards',
      cols: 3,
      eyebrow: 'Three Tracks',
      title: '三条方向，三种能力结构',
      desc: '大三下就要开始选。三条路都要求电路基础，但工具链与思维方式差别很大。',
      items: [
        {
          tag: '数字',
          tagType: 'tag-indigo',
          title: '数字前端 / 验证 / 后端',
          desc: '用 Verilog 描述逻辑，用综合与布局布线把它变成版图。岗位最多，转行门槛相对友好。',
          meta: ['Verilog', 'SystemVerilog', 'UVM', 'DC / Innovus']
        },
        {
          tag: '模拟',
          tagType: 'tag-amber',
          title: '模拟与射频',
          desc: '和晶体管特性、噪声、匹配、寄生参数打交道，经验权重高，成长慢但越老越值钱。',
          meta: ['器件物理', 'Spectre', 'Virtuoso', '噪声与匹配']
        },
        {
          tag: '工艺',
          tagType: 'tag-green',
          title: '工艺与器件',
          desc: '研究器件怎么造出来：光刻、刻蚀、薄膜、注入，以及新结构器件的电学特性。',
          meta: ['半导体物理', 'TCAD', '工艺整合', '良率分析']
        }
      ]
    },
    {
      type: 'note',
      text: '选方向前先做一件事：把《数字集成电路设计》和《模拟集成电路设计》各学完前四章，再决定自己更享受“写逻辑”还是“调波形”。不要只凭听说。'
    }
  ]
}
