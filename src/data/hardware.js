// 人工智能 + 硬件（软硬结合）学习数据

export const whyCards = [
  {
    tag: '算力墙',
    title: '模型在长大，单卡在撞墙',
    desc: '参数规模的增长速度远快于显存容量与带宽。懂显存层级、会做并行与算子优化的人，比只会调 API 的人稀缺得多。'
  },
  {
    tag: '能效比',
    title: '端侧要的是“每瓦性能”',
    desc: '手机、车机、摄像头、机器人都在本地跑模型。同一个模型，量化与硬件选型不同，功耗可能差 10 倍。'
  },
  {
    tag: '成本',
    title: '推理成本决定商业化',
    desc: '训练一次很贵，但要推理一亿次。批处理、算子融合、蒸馏、专用芯片，都是把单位成本打下来的手段。'
  },
  {
    tag: '具身',
    title: '模型终要闭环到物理世界',
    desc: '感知—决策—控制必须在毫秒级完成，还要处理传感器噪声与实时性约束，纯软件视角不够用。'
  }
]

export const stackLayers = [
  {
    level: 'L4',
    title: '应用与产品层',
    soft: '业务逻辑、交互、数据闭环、离线评测',
    hard: '整机、摄像头、传感器、执行器',
    you: '能把模型封装成稳定可用的产品，定义端到端指标'
  },
  {
    level: 'L3',
    title: '框架与编译层',
    soft: 'PyTorch、ONNX、TensorRT、TVM、MLIR、TFLite',
    hard: '算子库、驱动、指令集、DLA / NPU 编译器',
    you: '能导出、量化、编译、定位精度与性能损失'
  },
  {
    level: 'L2',
    title: '系统软件层',
    soft: 'CUDA / ROCm、Linux、RTOS、通信与调度',
    hard: 'GPU、NPU、FPGA、MCU、DMA 与中断',
    you: '理解并行、内存、时延与功耗的真实边界'
  },
  {
    level: 'L1',
    title: '芯片与电路层',
    soft: 'Verilog、体系结构仿真、RTL 验证',
    hard: 'MAC 阵列、SRAM、存算一体、先进封装',
    you: '知道一次矩阵乘在硅片上如何被执行'
  }
]

export const paths = [
  {
    en: 'Inference & GPU',
    title: '推理加速与 GPU 工程',
    fit: '适合喜欢性能调优、对数字敏感的人',
    core: ['CUDA / Triton', 'C++', 'NVIDIA Nsight', 'TensorRT', '量化与算子融合'],
    desc: '把训练好的模型变成低延迟、高吞吐的服务：写自定义算子、做图优化、压显存、调 batch 与并发。',
    project: '手写 LayerNorm / FlashAttention 简化版，与 PyTorch 对比吞吐',
    tag: '岗位多'
  },
  {
    en: 'Edge AI',
    title: '端侧 AI 与嵌入式',
    fit: '适合喜欢动手、愿意和板子打交道的人',
    core: ['C / C++', 'Linux', 'Jetson', 'TFLite Micro', '模型压缩'],
    desc: '在功耗与算力都受限的设备上跑模型：量化、剪枝、蒸馏，配合 NPU / DSP 后端，把精度损失控制住。',
    project: 'Jetson 上 YOLO 实时检测 1080p 30 FPS，功耗压到 15W 内',
    tag: '落地快'
  },
  {
    en: 'Embodied AI',
    title: '具身智能与机器人',
    fit: '适合同时喜欢算法与控制、想做系统的人',
    core: ['ROS 2', 'SLAM', '运动规划', 'VLA 模型', '强化学习'],
    desc: '让模型从屏幕走进物理世界：感知建图、抓取规划、视觉—语言—动作模型，都要考虑实时性与安全性。',
    project: '桌面机械臂随机抓取，成功率 70% 以上',
    tag: '前沿'
  },
  {
    en: 'Chip & Compiler',
    title: 'AI 芯片与编译',
    fit: '适合体系结构、数字电路基础扎实的人',
    core: ['计算机体系结构', 'Verilog', 'TVM / MLIR', 'FPGA', '量化'],
    desc: '从指令集与数据流出发设计加速器，或用编译器把模型映射到不同后端。门槛最高，也最难被替代。',
    project: 'FPGA 上实现 4bit 量化矩阵乘，与 CPU 基线对比',
    tag: '门槛高'
  }
]

export const stages = [
  {
    index: '00',
    title: '打地基',
    term: '大一下 — 大二上',
    goal: '能读写 C/C++，理解程序如何占用内存',
    tasks: ['C / C++ 指针与内存管理', 'Linux 常用命令与编译链', '计算机组成原理', '数字逻辑基础'],
    deliverable: '用 C 手写矩阵乘，Measure 不同循环顺序的耗时差异'
  },
  {
    index: '01',
    title: '建立系统视角',
    term: '大二',
    goal: '知道一个算子为什么快、为什么慢',
    tasks: ['操作系统（进程 / 虚拟内存 / IO）', '计算机体系结构', '并行计算基础', 'CUDA 入门'],
    deliverable: 'CUDA 实现向量加与矩阵乘，用 Nsight 分析瓶颈'
  },
  {
    index: '02',
    title: '让模型跑得快',
    term: '大三上',
    goal: '能把 PyTorch 模型压到端侧并达标',
    tasks: ['量化 / 剪枝 / 蒸馏', 'ONNX 导出与算子检查', 'TensorRT / TFLite', '精度与性能评测'],
    deliverable: 'YOLO 在 Jetson 上达到 30 FPS，给出精度—速度曲线'
  },
  {
    index: '03',
    title: '打通端到端',
    term: '大三下',
    goal: '摄像头进、动作出，全链路自己搭',
    tasks: ['ROS 2 节点与通信', '传感器标定与时序', 'TinyML 与 MCU', '实时性与功耗约束'],
    deliverable: '视觉检测 → 决策 → 舵机 / 电机控制的完整闭环'
  },
  {
    index: '04',
    title: '形成作品',
    term: '大四',
    goal: '有一件能讲 30 分钟、有数据支撑的作品',
    tasks: ['软硬协同系统设计', '性能工程与成本核算', '开源与文档', '演示与答辩'],
    deliverable: '可复现的仓库 + 性能报告 + 演示视频'
  }
]

export const skillTable = [
  {
    course: '计算机组成原理',
    soft: 'C 指针、内存布局、编译链接',
    hard: '流水线、Cache、总线、DMA',
    verify: '手写矩阵乘，比较不同数据布局的耗时'
  },
  {
    course: '操作系统',
    soft: '进程 / 线程、内存管理、IO 模型',
    hard: '中断、驱动、实时调度',
    verify: '多线程推理服务；写一个字符设备驱动'
  },
  {
    course: '并行计算',
    soft: 'CUDA / Triton、Nsight、核函数设计',
    hard: 'SM 结构、显存层级、带宽与占用率',
    verify: '手写 softmax，与 PyTorch 对比吞吐与显存'
  },
  {
    course: '数字电路 / 体系结构',
    soft: 'Verilog 仿真、时序约束',
    hard: 'MAC 阵列、量化电路、数据流',
    verify: 'FPGA 上实现 4bit 矩阵乘并与 CPU 对比'
  },
  {
    course: '机器学习系统',
    soft: '模型导出、图优化、推理引擎',
    hard: 'NPU 后端、算子支持列表',
    verify: '同一模型在 CPU / GPU / NPU 三端测延迟'
  }
]

export const kit = [
  {
    name: 'Jetson Orin Nano Super 开发者套件',
    price: '¥2500 — 3200',
    use: '端侧 GPU 推理、TensorRT、机器人主控',
    note: '最值得买的一块“真机”，生态与资料最完整'
  },
  {
    name: '树莓派 5（8GB）+ 摄像头',
    price: '¥800 — 1100',
    use: '视觉采集、ROS 2 节点、轻量推理',
    note: '适合做系统集成，算力有限，别指望跑大模型'
  },
  {
    name: 'Coral USB / Hailo-8L 加速棒',
    price: '¥500 — 900',
    use: 'NPU 后端对比、低功耗推理',
    note: '用来体会“同一模型换硬件后端”的差异'
  },
  {
    name: 'ESP32-S3 开发板',
    price: '¥40 — 80',
    use: 'TinyML、关键词唤醒、传感器采集',
    note: '成本最低的入门板，适合建立“模型进固件”的直觉'
  },
  {
    name: 'FPGA 开发板（PYNQ-Z2 / Artix-7）',
    price: '¥800 — 2000',
    use: '硬件加速器、Verilog、软硬协同',
    note: '确定要走芯片方向再买，否则容易吃灰'
  },
  {
    name: '云 GPU（RTX 4090 / A10）',
    price: '¥2 — 6 / 小时',
    use: '训练、微调、大模型实验',
    note: '训练不要买卡，按小时租；本地只做推理与调试'
  }
]

export const projects = [
  {
    level: 'L1',
    title: 'ESP32 关键词唤醒',
    stack: 'TFLite Micro + MFCC + C',
    desc: '采集“开灯 / 关灯”语音，训练小模型并烧进 MCU，做一个离线语音开关。',
    metric: '模型 < 100 KB，识别延迟 < 200 ms'
  },
  {
    level: 'L2',
    title: 'Jetson 实时目标检测',
    stack: 'YOLOv8n + TensorRT FP16 + GStreamer',
    desc: '摄像头接入、ONNX 导出、引擎构建、流水线调优，观察 FP16 与 INT8 的精度差异。',
    metric: '1080p 30 FPS，整机功耗 < 15 W'
  },
  {
    level: 'L3',
    title: '手写算子性能对比',
    stack: 'CUDA / Triton + Nsight Compute',
    desc: '实现 LayerNorm 或 softmax，分析显存访问与占用率，逐步逼近框架实现。',
    metric: '达到 PyTorch 同规模算子的 80% 以上吞吐'
  },
  {
    level: 'L4',
    title: '桌面机械臂抓取',
    stack: 'ROS 2 + 视觉标定 + MoveIt / ACT',
    desc: '相机标定、目标位姿估计、抓取规划与执行，处理遮挡与失败重试。',
    metric: '随机摆放 20 次，成功率 > 70%，单次 < 8 s'
  }
]

export const mistakes = [
  '先买硬件再学基础：板子大概率吃灰。先用云 GPU 和模拟器把软件链路跑通，再上真机。',
  '把“跑通 Demo”当项目：没有延迟、吞吐、功耗、内存这些指标，就无法证明你做了工程。',
  '只学框架不学体系结构：换一个硬件后端就不会优化，遇到性能问题只能靠猜。',
  '忽视 C/C++ 与 Linux：驱动、部署、崩溃调试都绕不开，这是软硬结合的地基。',
  '追新硬件：先把一套 Jetson 或树莓派吃透，比同时拥有五块板子更有价值。'
]

export const deployCode = `# 1. 在训练机上导出 ONNX（固定输入尺寸，方便端侧优化）
python export.py --weights yolov8n.pt --imgsz 640 --simplify

# 2. 在 Jetson 上构建 TensorRT 引擎（FP16 加速）
trtexec --onnx=yolov8n.onnx --fp16 \\
        --minShapes=images:1x3x640x640 \\
        --optShapes=images:1x3x640x640 \\
        --maxShapes=images:1x3x640x640 \\
        --saveEngine=yolov8n_fp16.engine

# 3. 跑推理并记录端到端指标（含预处理与后处理）
python infer.py --engine yolov8n_fp16.engine --source csi://0 \\
                --report latency,fps,power`
