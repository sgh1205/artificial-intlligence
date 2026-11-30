// 企业学习平台与竞赛通道数据

export const cnPlatforms = [
  {
    company: '百度',
    name: '飞桨 AI Studio 星河社区',
    url: 'https://aistudio.baidu.com/',
    tag: '免费算力',
    desc: '在线 Notebook、课程、数据集与竞赛一体，注册即送算力卡，跑通深度学习全流程几乎零成本。',
    best: '零基础入门、复现与参赛'
  },
  {
    company: '阿里云',
    name: '天池大数据众智平台',
    url: 'https://tianchi.aliyun.com/',
    tag: '竞赛为主',
    desc: '国内最活跃的算法竞赛平台之一，赛题多来自真实业务，赛后可查看优秀方案的开源代码。',
    best: '用真实赛题练工程能力'
  },
  {
    company: '阿里云',
    name: '魔搭 ModelScope',
    url: 'https://modelscope.cn/',
    tag: '模型社区',
    desc: '中文模型与数据集社区，模型卡片、在线体验、微调教程齐全，适合快速验证想法。',
    best: '找模型、做微调、看中文文档'
  },
  {
    company: '腾讯',
    name: '腾讯云开发者社区 / 腾讯开悟',
    url: 'https://cloud.tencent.com/developer',
    tag: '社区 + 竞技',
    desc: '技术文章与最佳实践丰富；“开悟”平台提供多智能体强化学习环境，可提交策略打排位。',
    best: '工程实践、强化学习方向'
  },
  {
    company: '华为',
    name: '昇腾社区 + 华为云开发者学堂',
    url: 'https://www.hiascend.com/',
    tag: '软硬结合',
    desc: 'Ascend / MindSpore 全栈文档、算子开发指南、认证课程与实验环境，是国内少见的芯片到框架全链路资料。',
    best: '想走 AI 芯片、算子、CANN 方向'
  },
  {
    company: '字节跳动',
    name: '火山引擎开发者社区 / 掘金',
    url: 'https://developer.volcengine.com/',
    tag: '工程实战',
    desc: '大模型应用、推荐系统、云原生的一线实践文章；掘金社区适合沉淀笔记与建立技术影响力。',
    best: '应用开发、写技术博客'
  },
  {
    company: '科大讯飞',
    name: '讯飞开放平台',
    url: 'https://www.xfyun.cn/',
    tag: '语音方向',
    desc: '语音识别、合成、声纹等能力开放，文档与 Demo 完整，语音方向入门资料的首选。',
    best: '语音、多模态应用'
  },
  {
    company: '商汤',
    name: 'OpenMMLab',
    url: 'https://openmmlab.com/',
    tag: '视觉工具箱',
    desc: '检测、分割、姿态、生成等视觉算法工具箱，配置化训练与丰富的模型库，工业界使用广泛。',
    best: '计算机视觉方向'
  },
  {
    company: '美团',
    name: '美团技术团队博客',
    url: 'https://tech.meituan.com/',
    tag: '深度长文',
    desc: '搜索推荐、配送调度、计算机视觉的系统性文章，偏工程与业务结合，适合学习如何讲清一个系统。',
    best: '理解算法如何落地业务'
  },
  {
    company: '京东',
    name: '京东云开发者社区',
    url: 'https://developer.jdcloud.com/',
    tag: '行业实践',
    desc: '零售、物流、供应链场景的技术分享，含大模型应用与推理优化实践。',
    best: '行业应用与架构'
  },
  {
    company: '小米',
    name: '小米 AI 实验室 / MACE',
    url: 'https://github.com/XiaoMi/mace',
    tag: '端侧推理',
    desc: '面向移动端的推理框架，文档里有大量端侧优化细节，适合学习模型在手机上的落地方式。',
    best: '移动端、端侧部署'
  },
  {
    company: '华为',
    name: '华为 ICT 学院 / 人才在线',
    url: 'https://e.huawei.com/cn/talent/',
    tag: '认证课程',
    desc: '体系化的 ICT 与 AI 认证课程，部分高校可折算学分，也是参加华为系赛事的入口。',
    best: '系统课程 + 认证'
  }
]

export const intlPlatforms = [
  {
    company: 'NVIDIA',
    name: 'Deep Learning Institute (DLI)',
    url: 'https://www.nvidia.cn/training/',
    tag: 'GPU 加速',
    desc: 'CUDA、TensorRT、多 GPU 训练的官方课程，部分免费，配套云端 GPU 实验环境。'
  },
  {
    company: 'Google',
    name: 'TensorFlow 教程 + Kaggle Learn',
    url: 'https://www.kaggle.com/learn',
    tag: '免费微课',
    desc: '短小精悍的实战微课，覆盖 Python、特征工程、深度学习，学完可直接在 Kaggle 上练手。'
  },
  {
    company: 'Microsoft',
    name: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/zh-cn/training/',
    tag: '体系化',
    desc: 'Azure AI 与 AI Engineer 认证路径，中文资料完整，偏工程与应用落地。'
  },
  {
    company: 'Hugging Face',
    name: 'Hugging Face Learn',
    url: 'https://huggingface.co/learn',
    tag: '大模型',
    desc: 'LLM Course、Agents Course 等开源课程，边学边用 Transformers / Diffusers 实践。'
  },
  {
    company: 'AWS',
    name: 'AWS Skill Builder',
    url: 'https://skillbuilder.aws/',
    tag: '云上 AI',
    desc: '机器学习认证与托管服务课程，适合了解云上训练与推理的完整链路。'
  },
  {
    company: 'Meta',
    name: 'PyTorch Tutorials',
    url: 'https://pytorch.org/tutorials/',
    tag: '框架官方',
    desc: '从张量基础到分布式训练与部署的官方教程，示例代码可直接运行。'
  }
]

export const competitions = [
  {
    name: '天池大赛',
    host: '阿里云',
    cycle: '全年多场',
    form: '算法赛 / 创新应用赛',
    channel: '实习与校招面试机会',
    desc: '赛题来自电商、交通、医疗等真实场景，优秀选手通常能获得阿里系实习或校招面试机会，赛后可学习开源方案。'
  },
  {
    name: '腾讯广告算法大赛',
    host: '腾讯',
    cycle: '每年一届',
    form: '推荐 / 广告算法',
    channel: '校招绿色通道',
    desc: '工业级推荐与广告赛题，数据规模大、评价严格。Top 队伍通常可获得腾讯校招面试机会或绿色通道。'
  },
  {
    name: '百度飞桨 AI Studio 竞赛',
    host: '百度',
    cycle: '全年多场',
    form: 'CV / NLP / 应用创新',
    channel: '校招绿色通道',
    desc: '与飞桨生态绑定，参赛免费使用算力。获奖团队通常可获得百度校招绿色通道或面试机会。'
  },
  {
    name: '华为软件精英挑战赛',
    host: '华为',
    cycle: '每年春季',
    form: '算法 + 工程优化',
    channel: '招聘绿色通道',
    desc: '面向在校生的大型编程赛事，赛题偏工程与性能优化，优秀选手可进入华为招聘绿色通道。'
  },
  {
    name: '华为 ICT 大赛',
    host: '华为',
    cycle: '每年',
    form: '实践赛 / 创新赛',
    channel: '实习与就业优先',
    desc: '覆盖网络、云、AI 等技术方向，获奖者在华为及生态企业的实习与招聘中通常享有优先机会。'
  },
  {
    name: '科大讯飞 A.I. 开发者大赛',
    host: '科大讯飞',
    cycle: '每年',
    form: '语音 / 多模态 / 行业应用',
    channel: '实习与产业对接',
    desc: '语音与多模态方向的经典赛事，优秀团队可获得讯飞实习、就业机会以及产业资源对接。'
  },
  {
    name: '腾讯开悟多智能体大赛',
    host: '腾讯 AI Lab',
    cycle: '每年',
    form: '强化学习 / 多智能体',
    channel: '面试机会',
    desc: '在“王者荣耀”等复杂环境中训练 AI 策略，优胜队伍通常能获得腾讯 AI Lab 相关岗位的面试机会。'
  },
  {
    name: '字节跳动青训营 / Byte Camp',
    host: '字节跳动',
    cycle: '寒暑假',
    form: '训练营 + 项目实战',
    channel: '直通面试',
    desc: '前端、后端、客户端、大数据等方向的项目制训练营，结营表现优秀者可直接获得面试机会。'
  },
  {
    name: 'RoboMaster 机甲大师赛',
    host: '大疆',
    cycle: '每年',
    form: '机器人软硬件综合',
    channel: '实习与校招优先',
    desc: '视觉、电控、机械、算法全栈协同的机器人赛事，获奖队员在进入大疆等机器人企业时通常享有优先通道。'
  },
  {
    name: '全国大学生智能汽车竞赛',
    host: '教育部 + 百度等',
    cycle: '每年',
    form: '嵌入式 + 感知控制',
    channel: '实习机会',
    desc: '含百度智慧交通等企业赛题，涉及摄像头感知、控制与嵌入式部署，优秀队伍可获得企业实习机会。'
  },
  {
    name: '中国软件杯',
    host: '工信部等',
    cycle: '每年',
    form: '企业命题开发',
    channel: '实习与优先录用',
    desc: '赛题由企业出题，交付偏完整软件系统，多家企业会为优秀团队提供实习与优先录用机会。'
  }
]

export const recognized = [
  {
    name: 'Kaggle 竞赛',
    host: 'Kaggle',
    value: '全球认可度高，奖牌是简历硬通货',
    note: '没有官方直通，但招聘方普遍认可；拿到 Expert / Master 更有说服力'
  },
  {
    name: 'ACM-ICPC / CCPC',
    host: 'ICPC 基金会 / 中国计算机学会',
    value: '算法与编码能力的强证明',
    note: '外企与大厂算法岗非常看重，区域赛银牌以上有明显加分'
  },
  {
    name: '全国大学生数学建模竞赛',
    host: '中国工业与应用数学学会',
    value: '建模、写作与协作能力',
    note: '国奖在保研与部分企业简历筛选中加分明显'
  },
  {
    name: '“挑战杯” / 中国国际大学生创新大赛',
    host: '共青团中央 / 教育部等',
    value: '项目完整度与商业价值',
    note: '适合有产品化想法的团队，对创业与保研帮助更大'
  },
  {
    name: '中国大学生计算机设计大赛',
    host: '教育部相关教指委',
    value: '作品完整度与工程实现',
    note: '适合作为第一个完整项目的展示舞台'
  },
  {
    name: 'CVPR / NeurIPS 等竞赛 Track',
    host: '顶会组委会',
    value: '科研与前沿算法能力',
    note: '想读研或进大模型团队，顶会竞赛名次比普通比赛更有分量'
  }
]

export const talentPrograms = [
  {
    name: '华为「天才少年」',
    company: '华为',
    require: '顶级竞赛名次、顶会论文或硬核工程成果',
    channel: '定向招聘，薪资单独定级'
  },
  {
    name: '阿里「阿里星」',
    company: '阿里巴巴',
    require: '顶尖科研或工程能力，通常需论文 / 竞赛双重背书',
    channel: '校招顶尖人才通道'
  },
  {
    name: '腾讯「青云计划」',
    company: '腾讯',
    require: '技术深度突出，竞赛、开源或论文有强证明',
    channel: '校招提前批与专项面试'
  },
  {
    name: '百度「AIDU 计划」',
    company: '百度',
    require: 'AI 方向科研潜力，顶会论文或顶级竞赛',
    channel: '定向培养与校招通道'
  },
  {
    name: '字节「Top Seed」',
    company: '字节跳动',
    require: '大模型 / 多模态方向顶尖成果',
    channel: '顶尖人才校招计划'
  },
  {
    name: '美团「北斗计划」',
    company: '美团',
    require: '算法与工程能力顶尖，竞赛或论文有硬成绩',
    channel: '校招顶尖人才通道'
  }
]

export const offerPaths = [
  {
    step: '01',
    title: '竞赛拿到名次',
    desc: '选 1—2 个与目标岗位强相关的比赛，打进前列。名次是敲门砖，方案质量才是面试谈资。'
  },
  {
    step: '02',
    title: '进入人才库 / 绿色通道',
    desc: '按官方要求提交简历与方案，进入企业人才库，获得免笔试或直通面试资格。'
  },
  {
    step: '03',
    title: '实习验证',
    desc: '面试通过后先实习 2—3 个月，用真实业务证明协作与交付能力，这是转正的关键一步。'
  },
  {
    step: '04',
    title: '转正或校招 offer',
    desc: '实习表现达标即可转正；未转正也能带着实习经历参加校招，议价能力明显更强。'
  }
]

export const contestTips = [
  '先看赛题与数据规模，再决定投入。数据量大、评测严格的比赛，含金量通常更高。',
  '组队优先补齐短板：一个建模、一个工程、一个写作与答辩，比三个同质队友有效。',
  '赛后一定要读 Top 方案并复现一遍，这是提升最快的一步，也是面试最好的素材。',
  '把代码整理成可复现仓库，写清数据处理、训练配置与指标，比只贴一张排行榜截图有用。',
  '控制时间成本：一个赛季认真打一场，好过同时报名五场全部半途而废。',
  '警惕“付费内推”“保 offer”宣传，正规企业的竞赛通道不会收费。'
]

export const usagePlan = [
  {
    phase: '入门期',
    title: '先把一条链路跑通',
    desc: '用飞桨 AI Studio 或 Kaggle Learn 完成一个端到端项目：数据、训练、评估、推理。不要一上来就追 SOTA。'
  },
  {
    phase: '进阶期',
    title: '在真实赛题里被评测',
    desc: '选一场天池或飞桨比赛，完整走完提交、复盘、改进的循环，学会看指标与误差来源。'
  },
  {
    phase: '求职期',
    title: '把成绩转成机会',
    desc: '关注企业青训营、人才计划与实习招聘的时间线，提前 6—12 个月准备简历与项目讲解。'
  }
]
