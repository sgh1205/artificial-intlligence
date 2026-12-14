import curriculum from './curriculum'
import methods from './methods'
import applications from './applications'
import trends from './trends'
import tools from './tools'
import flow from './flow'
import platforms from './platforms'
import career from './career'
import graduate from './graduate'

export const icModules = {
  curriculum,
  algorithms: methods,
  applications,
  trends,
  frameworks: tools,
  hardware: flow,
  platforms,
  career,
  graduate
}

export const icEntries = [
  {
    to: '/ic/curriculum',
    index: '01',
    title: '知识图谱与课程体系',
    desc: '四个阶段、五层知识、三条方向，把四年课程排成一条主线。',
    featured: true,
    accent: '#0d9488'
  },
  {
    to: '/ic/algorithms',
    index: '02',
    title: '核心设计方法',
    desc: '从 SPICE 仿真到布局布线，九类方法覆盖完整链路。',
    accent: '#0891b2'
  },
  {
    to: '/ic/applications',
    index: '03',
    title: '应用场景',
    desc: '手机、汽车、算力、射频与存储，十个行业的芯片长什么样。',
    accent: '#059669'
  },
  {
    to: '/ic/trends',
    index: '04',
    title: '发展趋势',
    desc: 'Chiplet、存算一体、硅光与开源 EDA 的机会窗口。',
    accent: '#d97706'
  },
  {
    to: '/ic/frameworks',
    index: '05',
    title: 'EDA 与开源工具',
    desc: '无需 license 也能走完 RTL 到 GDS 的十二个工具。',
    accent: '#7c3aed'
  },
  {
    to: '/ic/hardware',
    index: '06',
    title: '从 RTL 到芯片',
    desc: '八个设计环节、三条岗位路径、五个上手阶段。',
    accent: '#ea580c'
  },
  {
    to: '/ic/platforms',
    index: '07',
    title: '平台与竞赛',
    desc: '大学计划、开源社区与集创赛等九项赛事。',
    accent: '#db2777'
  },
  {
    to: '/ic/career',
    index: '08',
    title: '就业方向',
    desc: '十类岗位的需求、技能与薪资量级。',
    accent: '#e11d48'
  },
  {
    to: '/ic/graduate',
    index: '09',
    title: '考研方向',
    desc: '六个报考方向、专业课与院校梯队的完整参考。',
    accent: '#2563eb'
  }
]
