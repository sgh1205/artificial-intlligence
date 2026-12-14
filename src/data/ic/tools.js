export default {
  key: 'frameworks',
  eyebrow: 'OPEN TOOLS',
  title: '不用等 license，也能走完整个流程',
  desc: '商业 EDA 是工业界标准，但学习阶段完全可以用开源工具搭出 RTL→GDS 的完整链路。下面 12 个工具覆盖仿真、综合、布局布线、版图与流片。',
  stats: [
    { value: '12 个', label: '开源工具' },
    { value: '5 个', label: '环节全覆盖' },
    { value: '0 元', label: '学习授权费' }
  ],
  sections: [
    {
      type: 'cards',
      cols: 3,
      eyebrow: 'Toolchain',
      title: '从验证到版图的开源组合',
      desc: '建议按“仿真 → 综合 → 布局布线 → 版图”的顺序逐个上手，不要一开始就装全家桶。',
      items: [
        {
          tag: '仿真',
          tagType: 'tag-indigo',
          title: 'Verilator',
          desc: '把 Verilog 编译成 C++ 模型，仿真速度极快，常用于回归与 CI；对 SystemVerilog 支持有限。',
          meta: ['verilator.org', 'C++ 模型', '高速回归']
        },
        {
          tag: '仿真',
          tagType: 'tag-indigo',
          title: 'Icarus Verilog',
          desc: '轻量级 Verilog 仿真器，安装简单，适合小模块与课程实验。',
          meta: ['iverilog', 'VCD 波形', '入门友好']
        },
        {
          tag: '验证',
          tagType: 'tag-cyan',
          title: 'cocotb',
          desc: '用 Python 写 testbench，配合任意仿真器驱动 DUT，适合快速搭验证环境。',
          meta: ['Python', '协程', '易集成']
        },
        {
          tag: '综合',
          tagType: 'tag-violet',
          title: 'Yosys',
          desc: '开源综合框架，支持 Verilog 读入、优化与技术映射，也是很多开源 EDA 流程的核心。',
          meta: ['YosysHQ/yosys', '网表', '可脚本化']
        },
        {
          tag: '实现',
          tagType: 'tag-green',
          title: 'OpenROAD',
          desc: 'RTL-to-GDS 的自动化流程，覆盖布局、CTS、布线与时序优化，工业界也在关注。',
          meta: ['OpenROAD', 'RTL-to-GDS', 'Tcl']
        },
        {
          tag: '流程',
          tagType: 'tag-green',
          title: 'OpenLane',
          desc: '把 OpenROAD、Yosys、Magic 等串成一键流程，配合 Sky130 PDK 可直接出 GDS。',
          meta: ['OpenLane', 'Sky130', '一键流程']
        },
        {
          tag: '模拟',
          tagType: 'tag-amber',
          title: 'ngspice',
          desc: '开源 SPICE 仿真器，支持 DC、AC、瞬态与噪声分析，适合课程实验与小电路验证。',
          meta: ['SPICE', '网表', '波形']
        },
        {
          tag: '模拟',
          tagType: 'tag-amber',
          title: 'Xyce',
          desc: '面向大规模电路的并行 SPICE，适合需要更快求解的仿真场景。',
          meta: ['并行', '大规模', 'Sandia']
        },
        {
          tag: '版图',
          tagType: 'tag-rose',
          title: 'Magic VLSI',
          desc: '经典版图编辑器，支持 DRC 与提取，配合开源 PDK 可完成单元级版图。',
          meta: ['版图', 'DRC', '提取']
        },
        {
          tag: '版图',
          tagType: 'tag-rose',
          title: 'KLayout',
          desc: '高性能 GDS/OASIS 查看与编辑工具，支持脚本化 DRC/LVS，日常查看版图必备。',
          meta: ['GDS', '脚本', 'DRC']
        },
        {
          tag: '构造',
          tagType: 'tag-slate',
          title: 'Chisel / Amaranth',
          desc: '用 Scala 或 Python 生成 Verilog 的硬件构造语言，适合参数化设计与快速迭代。',
          meta: ['Scala', 'Python', '生成 Verilog']
        },
        {
          tag: 'PDK',
          tagType: 'tag-blue',
          title: 'SkyWater Sky130 PDK',
          desc: '开源 130nm 工艺设计套件，含器件模型、标准单元与规则，是免费流片的基础。',
          meta: ['130nm', '开源 PDK', 'SkyWater']
        }
      ]
    },
    {
      type: 'code',
      lang: 'bash',
      title: '三条命令，跑通最小链路',
      code: `# 1. 综合：RTL → 门级网表
yosys -p "read_verilog counter.v; synth -top counter; write_json counter.json"

# 2. 仿真：Verilator 生成并编译 C++ 模型
verilator --cc --exe --build counter.v tb_counter.cpp
./obj_dir/Vcounter

# 3. 完整 RTL-to-GDS（需要 Docker 与 Sky130 PDK）
git clone https://github.com/The-OpenROAD-Project/OpenLane.git
cd OpenLane && make mount
./flow.tcl -design spm`
    },
    {
      type: 'table',
      eyebrow: 'Commercial vs Open',
      title: '商业工具与开源替代',
      desc: '学习用开源，求职要认识商业工具。两者的概念与流程是相通的。',
      columns: ['环节', '商业代表', '开源替代', '说明'],
      rows: [
        ['仿真', 'VCS、Xcelium', 'Verilator、iverilog', '商业工具对 SV/UVM 支持更完整'],
        ['综合', 'Design Compiler', 'Yosys', '约束与时序收敛能力差距明显'],
        ['布局布线', 'Innovus、ICC2', 'OpenROAD', '先进工艺仍以商业工具为主'],
        ['模拟仿真', 'Spectre、HSPICE', 'ngspice、Xyce', '模型与收敛性有差距'],
        ['版图', 'Virtuoso', 'Magic、KLayout', 'Magic 适合学习，Virtuoso 是行业标准'],
        ['DFT', 'Tessent、DFT Compiler', 'Fault', '工业级 DFT 基本被商业工具垄断']
      ]
    },
    {
      type: 'note',
      text: '开源工具的价值不是“替代商业工具”，而是让你在没有 license 的情况下真正跑完一次流程。跑通过一次，再学商业工具会快很多。'
    }
  ]
}
