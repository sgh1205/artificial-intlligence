export default {
  key: 'hardware',
  eyebrow: 'RTL TO SILICON',
  title: '从一行 Verilog，到一颗能测的芯片',
  desc: 'IC 的学习不能停在课本。设计流程有八个环节，每个环节都有明确的输入、输出与验收标准。把这条链路亲手走一遍，比刷十套题更能建立工程直觉。',
  stats: [
    { value: '8 个', label: '设计环节' },
    { value: '3 条', label: '岗位路径' },
    { value: '5 阶段', label: '上手路线' }
  ],
  sections: [
    {
      type: 'steps',
      eyebrow: 'Design Flow',
      title: '芯片是怎么被做出来的',
      desc: '每一环的交付物，都是下一环的输入。任何一环糊弄，后面都会以更贵的方式暴露。',
      items: [
        {
          index: '01',
          title: '规格定义',
          term: '系统 / 架构',
          goal: '把需求翻译成可验证的指标',
          tasks: ['功能列表', '接口与协议', '性能/功耗/面积目标', '工艺与封装选型'],
          deliverable: '一份可评审的规格书，含验收指标与边界条件'
        },
        {
          index: '02',
          title: 'RTL 设计',
          term: '数字前端',
          goal: '用可综合的代码描述电路行为',
          tasks: ['Verilog / SystemVerilog', '时钟与复位策略', '模块划分', '低功耗编码'],
          deliverable: '可综合、无 latch、通过 lint 的 RTL 代码'
        },
        {
          index: '03',
          title: '功能验证',
          term: 'DV',
          goal: '证明设计在做该做的事',
          tasks: ['测试计划', 'UVM 环境', '断言与覆盖率', '回归'],
          deliverable: '覆盖率报告与回归通过记录'
        },
        {
          index: '04',
          title: '逻辑综合',
          term: '综合',
          goal: '把 RTL 映射到标准单元',
          tasks: ['时序约束 SDC', '面积/时序优化', '网表输出', '拥塞预估'],
          deliverable: '门级网表 + 首次时序报告'
        },
        {
          index: '05',
          title: 'DFT 插入',
          term: 'DFT',
          goal: '让芯片出厂后可被测试',
          tasks: ['扫描链插入', 'ATPG', 'MBIST', '覆盖率分析'],
          deliverable: '带扫描链的网表与测试向量'
        },
        {
          index: '06',
          title: '布局布线',
          term: '后端',
          goal: '把网表放进真实的硅片面积',
          tasks: ['Floorplan', 'Placement', 'CTS', 'Routing'],
          deliverable: '满足 DRC/LVS 的版图与寄生参数'
        },
        {
          index: '07',
          title: '签核',
          term: '后端 / 时序',
          goal: '确认芯片在工艺角下都能工作',
          tasks: ['STA 多 corner', '功耗与 IR Drop', 'EM/热', '物理验证'],
          deliverable: '签核报告：时序、功耗、可靠性全部达标'
        },
        {
          index: '08',
          title: '流片与测试',
          term: '制造 / 测试',
          goal: '把设计变成可量产的芯片',
          tasks: ['GDS 交付', 'MPW / 掩膜', 'CP 中测', 'FT 成测与封装'],
          deliverable: '可工作的样片与测试数据'
        }
      ]
    },
    {
      type: 'cards',
      cols: 3,
      eyebrow: 'Three Tracks',
      title: '三条岗位路径，技能侧重不同',
      desc: '流程是同一个流程，但每个人只深挖其中一段。先选一段做深，再横向扩展。',
      items: [
        {
          tag: '前端',
          tagType: 'tag-indigo',
          title: '数字前端与验证',
          desc: '写 RTL、搭验证环境、调协议。岗位数量最多，也最容易通过 FPGA 项目积累作品。',
          meta: ['Verilog', 'UVM', '协议', 'Python']
        },
        {
          tag: '模拟',
          tagType: 'tag-amber',
          title: '模拟与射频',
          desc: '设计放大器、ADC、PLL、电源，和噪声、匹配、寄生参数较劲，经验曲线很陡。',
          meta: ['Spectre', 'Virtuoso', '噪声', '版图']
        },
        {
          tag: '后端',
          tagType: 'tag-green',
          title: '后端与 DFT',
          desc: '做布局布线、时序收敛、功耗与测试，工程性强，对脚本与工具流程要求高。',
          meta: ['Innovus', 'PrimeTime', 'Tcl', 'DFT']
        }
      ]
    },
    {
      type: 'steps',
      eyebrow: 'Learning Path',
      title: '五个阶段，把流程走一遍',
      desc: '每个阶段都以一个能在板子上或仿真里跑起来的结果结束。',
      items: [
        {
          index: '01',
          title: '数字逻辑与 Verilog',
          term: '大二上',
          goal: '能写可综合的组合与时序逻辑',
          tasks: ['数电', 'Verilog 语法', '状态机', '仿真波形'],
          deliverable: 'FPGA 上的流水灯 + 按键消抖，波形可解释'
        },
        {
          index: '02',
          title: '接口与外设',
          term: '大二下',
          goal: '能按协议实现一个外设',
          tasks: ['UART / I2C / SPI', '跨时钟域', 'FIFO', '逻辑分析仪'],
          deliverable: 'FPGA 与传感器通信，抓包验证时序'
        },
        {
          index: '03',
          title: '体系结构与 CPU',
          term: '大三上',
          goal: '理解指令如何变成数据通路',
          tasks: ['流水线', '冒险处理', '存储层次', 'RISC-V 指令集'],
          deliverable: '三级或五级流水线 CPU，跑通冒泡排序'
        },
        {
          index: '04',
          title: '验证与综合',
          term: '大三下',
          goal: '能证明设计正确并看到代价',
          tasks: ['UVM / cocotb', '覆盖率', 'SDC 约束', 'Yosys 综合'],
          deliverable: '一个有覆盖率报告的验证环境 + 面积时序报告'
        },
        {
          index: '05',
          title: '后端与流片',
          term: '大四',
          goal: '完成一次 RTL-to-GDS',
          tasks: ['OpenLane', 'DRC/LVS', 'STA', 'Tiny Tapeout'],
          deliverable: 'GDS 文件或一次真实流片的测试结果'
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Course ↔ Tool',
      title: '课程、工具与验收方式',
      desc: '同样的课，能不能动手是分水岭。右边一列是检验方式。',
      columns: ['课程', '对应工具', '关键概念', '怎么验证'],
      rows: [
        ['数字电子技术', 'Logisim、FPGA', '组合逻辑、时序、竞争冒险', '用门电路搭一个计数器并测波形'],
        ['数字集成电路设计', 'Vivado、Design Compiler', '标准单元、时序、面积', '综合前后对比门数与关键路径'],
        ['计算机体系结构', 'RISC-V 模拟器、FPGA', '流水线、缓存、分支预测', '实现五级流水线并测 CPI'],
        ['验证方法学', 'UVM、cocotb', '激励、参考模型、覆盖率', '给一个模块写出 95% 覆盖率的测试'],
        ['模拟集成电路', 'Spectre、ngspice', '偏置、增益、噪声、稳定性', '设计两级运放并仿真 AC/噪声'],
        ['集成电路工艺', 'TCAD、版图工具', '光刻、扩散、器件结构', '画出一个反相器的完整版图并通过 DRC']
      ]
    },
    {
      type: 'code',
      lang: 'bash',
      title: '最小可运行流程',
      code: `# 1. 仿真：编译并运行自检 testbench
iverilog -g2012 -o sim counter_tb.sv counter.sv
vvp sim

# 2. 综合：看门数与资源
yosys -p "read_verilog counter.v; synth -top counter; stat"

# 3. 完整实现：OpenLane + Sky130
./flow.tcl -design counter -tag first_run`
    },
    {
      type: 'table',
      eyebrow: 'Starter Kit',
      title: '入门硬件清单（参考价）',
      desc: '价格随渠道波动。原则：先用一块板把项目做完，再考虑升级。',
      columns: ['设备', '参考价', '用途', '建议'],
      rows: [
        ['Tang Nano 9K（国产 FPGA）', '¥100 — 200', 'Verilog 入门、小项目', '最便宜的起点，够玩很久'],
        ['Basys 3 / Nexys A7', '¥1200 — 3500', '课程实验、完整外设', '学校有就先用学校的'],
        ['USB 逻辑分析仪', '¥80 — 300', '抓时序、调协议', '调 UART/SPI 的必需品'],
        ['入门示波器', '¥1000 — 3000', '看模拟波形、电源纹波', '做模拟方向再买'],
        ['万用表 + 焊台', '¥200 — 600', '测电压、焊排针', '基础工具，长期使用'],
        ['Tiny Tapeout 流片名额', '约 $100 — 300', '真实流片、拿到样片', '有完整设计后再报名']
      ]
    },
    {
      type: 'cards',
      cols: 2,
      eyebrow: 'Projects',
      title: '四个能写进简历的项目',
      desc: '每个项目都要有可复现的仓库、波形或测试数据，而不是一张开发板照片。',
      items: [
        {
          tag: 'L1',
          tagType: 'tag-green',
          title: 'FPGA 上的 4 位 CPU',
          desc: '自定义指令集、寄存器堆、ALU 与控制器，用汇编跑通循环与条件分支。',
          meta: ['Verilog', '状态机', 'FPGA']
        },
        {
          tag: 'L2',
          tagType: 'tag-cyan',
          title: 'UART / SPI 外设 IP',
          desc: '带 FIFO 与跨时钟域处理，配自检 testbench 和逻辑分析仪抓包。',
          meta: ['协议', 'CDC', '验证']
        },
        {
          tag: 'L3',
          tagType: 'tag-indigo',
          title: 'RISC-V 五级流水线',
          desc: '实现取指、译码、执行、访存、写回，处理数据冒险与控制冒险，测 CPI。',
          meta: ['体系结构', '流水线', 'RISC-V']
        },
        {
          tag: 'L4',
          tagType: 'tag-violet',
          title: 'Tiny Tapeout 流片',
          desc: '用 Sky130 PDK 完成 RTL-to-GDS，通过 DRC/LVS，拿到真实样片并测试。',
          meta: ['OpenLane', 'GDS', '流片']
        }
      ]
    },
    {
      type: 'list',
      eyebrow: 'Common Traps',
      title: '六个常见误区',
      desc: 'IC 学习周期长，方向错了代价很高。',
      ordered: true,
      items: [
        '只学理论不动手：看懂波形图和亲手调出波形，是两种能力。',
        '把 FPGA 当单片机用：只会调 IP 核，不理解时序与资源，简历没有竞争力。',
        '跳过验证：真实项目里验证人力往往超过设计，UVM 是硬技能。',
        '忽视脚本：Tcl/Python 是后端与 EDA 岗的日常工具，不会脚本效率减半。',
        '一开始就追先进工艺：先用 130nm 开源 PDK 走通流程，再谈 7nm。',
        '迷信“流片即正义”：没有测试数据与文档的流片，只是昂贵的纪念品。'
      ]
    }
  ]
}
