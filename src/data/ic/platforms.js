export default {
  key: 'platforms',
  eyebrow: 'LEARN & COMPETE',
  title: '课程、工具与赛事，都在这里',
  desc: 'IC 的公开学习资源比 AI 少，但高质量渠道很集中：高校课程、EDA 厂商大学计划、开源社区与企业赛事。选两三个用透即可。',
  stats: [
    { value: '12 个', label: '学习平台' },
    { value: '9 项', label: '主要赛事' },
    { value: '3 条', label: '入职通道' }
  ],
  sections: [
    {
      type: 'cards',
      cols: 3,
      eyebrow: 'Platforms',
      title: '十二个值得收藏的学习入口',
      desc: '多数免费。厂商大学计划通常需要学校邮箱注册。',
      items: [
        {
          tag: '课程',
          tagType: 'tag-indigo',
          title: '中国大学 MOOC',
          desc: '集成电路设计、半导体物理、数字/模拟电路等系统课程，适合补理论与跟课。',
          meta: ['系统课程', '免费旁听', 'icourse163.org']
        },
        {
          tag: '高校',
          tagType: 'tag-blue',
          title: '华为 ICT 学院',
          desc: '体系化 ICT 与芯片相关课程、认证与实验环境，部分高校可折算学分。',
          meta: ['认证', '实验', '高校合作']
        },
        {
          tag: 'EDA',
          tagType: 'tag-violet',
          title: 'Cadence 大学计划',
          desc: 'Virtuoso、Innovus 等工具的学术授权与官方培训资料，是接触工业工具的主要渠道。',
          meta: ['Virtuoso', 'Innovus', '学术授权']
        },
        {
          tag: 'EDA',
          tagType: 'tag-violet',
          title: 'Synopsys 大学计划',
          desc: 'Design Compiler、PrimeTime、VCS 等工具的教学资源与认证路径。',
          meta: ['DC', 'PrimeTime', 'VCS']
        },
        {
          tag: 'EDA',
          tagType: 'tag-violet',
          title: 'Siemens EDA 大学计划',
          desc: 'Calibre、Questa 等工具的学术支持，物理验证与仿真方向的必备工具。',
          meta: ['Calibre', 'Questa', 'DRC/LVS']
        },
        {
          tag: 'FPGA',
          tagType: 'tag-green',
          title: 'AMD（Xilinx）大学计划',
          desc: 'Vivado 免费版、PYNQ 教程与开源硬件项目，是数字设计上手最快的一条路。',
          meta: ['Vivado', 'PYNQ', '开源硬件']
        },
        {
          tag: '架构',
          tagType: 'tag-cyan',
          title: 'Arm 大学计划',
          desc: 'CPU 架构、SoC 设计教材与实验，理解处理器与总线协议的官方资料。',
          meta: ['Arm', 'SoC', '教材']
        },
        {
          tag: 'RISC-V',
          tagType: 'tag-rose',
          title: '平头哥开放社区',
          desc: 'RISC-V 处理器与无剑 SoC 平台资料，适合做开源芯片与嵌入式项目。',
          meta: ['RISC-V', 'SoC', '开源']
        },
        {
          tag: 'RISC-V',
          tagType: 'tag-rose',
          title: '芯来科技',
          desc: 'RISC-V 处理器 IP 与开发板资料，文档完整，适合做体系结构课程项目。',
          meta: ['RISC-V', 'IP', '开发板']
        },
        {
          tag: '开源',
          tagType: 'tag-amber',
          title: 'OpenROAD 社区',
          desc: 'RTL-to-GDS 开源流程的文档、教程与示例设计，学习后端流程的最佳入口。',
          meta: ['OpenROAD', 'Tutorial', 'Flow']
        },
        {
          tag: '流片',
          tagType: 'tag-slate',
          title: 'Tiny Tapeout',
          desc: '面向学生与爱好者的低成本流片项目，提交设计即可获得真实样片。',
          meta: ['流片', 'Sky130', '学生友好']
        },
        {
          tag: '教程',
          tagType: 'tag-green',
          title: 'Chipyard / ChipFlow',
          desc: '基于 RISC-V 的 SoC 生成框架与云端设计流程，适合进阶系统级项目。',
          meta: ['SoC', '生成器', 'Chisel']
        }
      ]
    },
    {
      type: 'table',
      eyebrow: 'Competitions',
      title: '九项主要赛事',
      desc: '集创赛与研究生创“芯”大赛是企业最常关注的赛事；电赛与挑战杯则对保研更有帮助。',
      columns: ['赛事', '主办', '周期', '形式', '对求职的价值'],
      rows: [
        ['全国大学生集成电路创新创业大赛（集创赛）', '工信部人才交流中心', '每年', '企业命题，设计/EDA/测试', '企业参与度高，优秀团队获实习与招聘关注'],
        ['中国研究生创“芯”大赛', '教育部学位中心等', '每年', '研究生团队，芯片与系统', '企业评审，优秀者获实习机会'],
        ['全国大学生 FPGA 创新设计大赛', '中国电子学会等', '每年', 'FPGA 项目与创新应用', '数字设计岗位认可度高'],
        ['集成电路 EDA 设计精英挑战赛', '中国电子学会等', '每年', 'EDA 算法与工具开发', 'EDA 企业与研究团队关注'],
        ['全国大学生电子设计竞赛（电赛）', '教育部', '两年一届', '硬件系统设计与实现', '保研与硬件岗位普遍认可'],
        ['华为 ICT 大赛', '华为', '每年', '实践赛 / 创新赛', '获奖者在华为及生态企业享优先机会'],
        ['“挑战杯”', '共青团中央等', '每年', '科技作品与创新项目', '保研加分，综合能力证明'],
        ['中国国际大学生创新大赛', '教育部等', '每年', '创业与产业化项目', '适合有产品化想法的团队'],
        ['ICCAD CAD Contest', 'IEEE / ACM', '每年', 'EDA 算法竞赛', '学术与 EDA 企业双重认可']
      ]
    },
    {
      type: 'table',
      eyebrow: 'Internships',
      title: '常见实习与提前批通道',
      desc: '芯片企业普遍采用“实习转正 + 校招提前批”。下表为常见情况，具体以企业官网为准。',
      columns: ['企业', '主要方向', '常见通道', '准备重点'],
      rows: [
        ['海思', '数字/模拟/验证/后端', '校招提前批、实习转正', 'RTL 与验证项目、时序基础'],
        ['紫光展锐', 'SoC、通信、射频', '提前批、实习', '协议与低功耗设计'],
        ['兆易创新', '存储、MCU', '校招提前批', '存储器电路与嵌入式'],
        ['韦尔股份', '图像传感器、模拟', '实习转正', '模拟电路与版图'],
        ['寒武纪', 'AI 芯片', '实习转正', '体系结构、数字设计'],
        ['地平线', '车规 AI 芯片', '实习转正', '低功耗、功能安全']
      ]
    },
    {
      type: 'flow',
      eyebrow: 'Contest to Offer',
      title: '竞赛到 offer 的四步',
      desc: '名次只是入场券，作品与面试表现决定结果。',
      items: [
        { index: '01', title: '选企业命题', desc: '优先选择有企业评审、有真实工程约束的赛题。' },
        { index: '02', title: '做出可验证作品', desc: '波形、版图、测试报告与代码仓库，比 PPT 更有说服力。' },
        { index: '03', title: '进入实习通道', desc: '通过赛事或提前批拿到实习，验证协作与交付能力。' },
        { index: '04', title: '转正或校招', desc: '实习转正，或带着完整项目参加校招，议价能力更强。' }
      ]
    },
    {
      type: 'list',
      eyebrow: 'Tips',
      title: '参赛的六条建议',
      desc: 'IC 赛事周期长、成本高，策略比热情重要。',
      ordered: true,
      items: [
        '优先选企业命题：赛题贴近真实流程，作品可以直接放进作品集。',
        '用开源 PDK 展示完整链路：RTL→GDS 的截图与报告，比单独一个模块更有分量。',
        '组队补短板：前端、验证、后端各一人，比三个人都写 RTL 更有效。',
        '控制流片预算：先用仿真与 FPGA 验证，确认设计稳定再报名流片。',
        '把过程写成文档：设计决策、踩坑记录与测试数据，是面试最好的素材。',
        '警惕“付费内推”“保 offer”，正规企业的赛事与实习通道不收费。'
      ]
    },
    {
      type: 'note',
      text: '赛事安排、企业通道与政策每年都会调整，请以主办方与企业官方公告为准。'
    }
  ]
}
