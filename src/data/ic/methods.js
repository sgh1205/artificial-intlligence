export default {
  key: 'algorithms',
  eyebrow: 'DESIGN METHODS',
  title: '芯片不是画出来的，是算出来的',
  desc: 'IC 设计的方法体系，本质是把“电路行为”转成可计算、可验证、可优化的形式。下面九类方法覆盖从器件仿真到物理实现的完整链路。',
  stats: [
    { value: '9 类', label: '核心方法' },
    { value: '8 个', label: '关键环节' },
    { value: '3 层', label: '抽象层次' }
  ],
  sections: [
    {
      type: 'cards',
      cols: 3,
      eyebrow: 'Nine Methods',
      title: '九类必须理解的方法',
      desc: '不要求每个都手写实现，但必须知道输入、输出、误差来源与工具在做什么。',
      items: [
        {
          tag: '器件层',
          tagType: 'tag-amber',
          title: '器件建模与电路仿真',
          desc: '用 BSIM 等模型描述晶体管，通过牛顿迭代求解非线性方程组，得到 DC、AC 与瞬态响应。',
          meta: ['BSIM', 'SPICE', '收敛性']
        },
        {
          tag: '逻辑层',
          tagType: 'tag-indigo',
          title: '逻辑综合',
          desc: '把 RTL 转成门级网表：布尔优化、常量传播、技术映射，在面积、时序、功耗之间折中。',
          meta: ['布尔优化', '技术映射', '约束']
        },
        {
          tag: '时序',
          tagType: 'tag-violet',
          title: '静态时序分析',
          desc: '不跑激励，直接穷举路径计算建立与保持裕量，识别关键路径与时钟域问题。',
          meta: ['STA', 'SDF', '多时钟域']
        },
        {
          tag: '物理',
          tagType: 'tag-green',
          title: '布局布线',
          desc: '把网表映射到硅片面积上：摆放标准单元、布线、优化拥塞与线长，决定最终能否收敛。',
          meta: ['P&R', '拥塞', '线长']
        },
        {
          tag: '时钟',
          tagType: 'tag-cyan',
          title: '时钟树综合',
          desc: '构建低偏斜的时钟网络，平衡插入延迟与功耗，处理时钟门控与多源时钟。',
          meta: ['CTS', '偏斜', '门控']
        },
        {
          tag: '验证',
          tagType: 'tag-rose',
          title: '形式验证',
          desc: '用数学方法证明两个设计等价，或证明某条性质永远成立，弥补仿真的覆盖盲区。',
          meta: ['等价性检查', 'SAT', '属性证明']
        },
        {
          tag: '测试',
          tagType: 'tag-blue',
          title: 'DFT 与 ATPG',
          desc: '插入扫描链、生成测试向量，用故障模型衡量覆盖率，让芯片出厂可被检测。',
          meta: ['扫描链', 'ATPG', '覆盖率']
        },
        {
          tag: '功耗',
          tagType: 'tag-amber',
          title: '功耗与 IR Drop',
          desc: '区分动态功耗与漏电，分析电源网络压降与电迁移，决定芯片能不能稳定工作。',
          meta: ['动态/静态功耗', 'IR Drop', 'EM']
        },
        {
          tag: '可靠性',
          tagType: 'tag-slate',
          title: '热分析与老化',
          desc: '温度会改变器件参数与延迟，电迁移与偏置温度不稳定会缩短寿命，需要在设计阶段留裕量。',
          meta: ['热仿真', 'EM', 'BTI']
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Method ↔ Tool',
      title: '方法、工具与验收方式',
      desc: '工具只是方法的实现。面试更在意你是否知道结果为什么对、为什么错。',
      columns: ['方法', '代表工具', '输入 → 输出', '怎么验证学会了'],
      rows: [
        ['电路仿真', 'ngspice、Spectre、HSPICE', '网表 → 波形与工作点', '手工算工作点，再与仿真对比误差'],
        ['逻辑综合', 'Yosys、Design Compiler', 'RTL → 门级网表', '看面积/时序报告，解释每条约束'],
        ['静态时序', 'OpenSTA、PrimeTime', '网表 + 约束 → 裕量报告', '构造一条违例路径并修掉它'],
        ['布局布线', 'OpenROAD、Innovus', '网表 → 版图', '报告拥塞、线长与 DRC 结果'],
        ['形式验证', 'Yosys EQ、Formality', '两个网表 → 等价/反例', '故意改一位逻辑，看工具能否报错'],
        ['DFT', 'Tessent、Fault', '网表 → 测试向量与覆盖率', '比较插入前后覆盖率变化'],
        ['功耗分析', 'Voltus、RedHawk', '版图 + 激励 → 功耗/压降图', '定位最热点并说明成因']
      ]
    },
    {
      type: 'code',
      lang: 'verilog',
      title: '从一个可综合模块开始',
      code: `module counter #(
  parameter WIDTH = 8
) (
  input  wire             clk,
  input  wire             rst_n,
  input  wire             en,
  output reg  [WIDTH-1:0] cnt
);

  always @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      cnt <= {WIDTH{1'b0}};
    end else if (en) begin
      cnt <= cnt + 1'b1;
    end
  end

endmodule`
    },
    {
      type: 'note',
      text: '写 RTL 的第一原则：心里要有一个电路。always 块描述的是触发器与组合逻辑，不是软件循环。每次写完都问自己“这会综合成什么”。'
    }
  ]
}
