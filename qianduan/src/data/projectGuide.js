export const systemLayers = [
  {
    step: '01',
    title: '前端界面',
    tech: 'Vue 3 · Element Plus · Vite',
    desc: '用 JS / CSS 和组件库写出图书、借阅、登录等页面，向后端发请求。',
  },
  {
    step: '02',
    title: '后端接口',
    tech: 'Node.js · Express',
    desc: '接收前端请求，处理登录鉴权、图书增删改查和借还业务逻辑。',
  },
  {
    step: '03',
    title: '本地数据库',
    tech: 'MySQL（本地部署即可）',
    desc: '在自己电脑上建表存储用户、图书和借阅记录，跑通前后端完整项目。',
  },
];

export const deployUpgradeNote = {
  badge: '后端拓展与上线',
  text: '基础版在本地跑通后，后端方向可进一步拓展 MongoDB 存数据、MinIO 存图片，并部署到云服务器对外访问（即你当前看到的线上版本）。',
};

export const learningFoundation = {
  label: '第一步 · 做出基础项目（本地部署就行）',
  items: ['前端：JS / CSS + Vue 3 + Element Plus + Vite', '后端：Node.js', '数据库：MySQL（本地运行）'],
  tip: '先不碰服务器和复杂中间件，在自己电脑上把前后端 + MySQL 完整跑通即可。',
};

export const learningPaths = [
  {
    id: 'frontend',
    badge: '前端方向拓展',
    subtitle: '偏重页面交互、数据可视化与 3D 展示',
    steps: [
      {
        stage: '基础项目前端',
        techs: ['JS / CSS', 'Vue 3', 'Element Plus', 'Vite'],
        desc: '熟练做出完整的图书管理前端页面与接口联调。',
      },
      {
        stage: '数据可视化',
        techs: ['ECharts', 'ECharts-GL'],
        desc: '学习 2D 数据统计图表以及 WebGL 3D 可视化大屏。',
      },
      {
        stage: '三维图形交互',
        techs: ['Three.js'],
        desc: '学习网页 3D 场景、光照材质、模型加载与空间交互。',
      },
    ],
  },
  {
    id: 'backend',
    badge: '后端方向拓展',
    subtitle: '偏重数据存储拓展与服务器部署运维',
    steps: [
      {
        stage: '基础项目后端',
        techs: ['Node.js', 'MySQL'],
        desc: '先在本地用 Node.js 写接口、用 MySQL 存数据，跑通基础版。',
      },
      {
        stage: '数据库与存图拓展',
        techs: ['MongoDB', 'MinIO'],
        desc: '拓展文档数据库 MongoDB，并用 MinIO 对象存储管理封面和头像。',
      },
      {
        stage: '部署服务器',
        techs: ['Linux', 'Nginx', 'Docker'],
        desc: '把项目部署到云服务器，做好反向代理、容器运行和日常运维。',
      },
    ],
  },
];

export const stackGroups = [
  {
    id: 'frontend',
    title: '前端技术栈',
    desc: '负责页面、交互与可视化，不用学数据库、MinIO 和服务器运维。',
    items: [
      { name: 'JS / CSS', tag: '基础项目', role: '控制页面交互逻辑、异步请求与布局样式。' },
      { name: 'Vue 3', tag: '基础项目', role: '用组件和响应式数据搭建页面与路由。' },
      { name: 'Element Plus', tag: '基础项目', role: '提供现成的表格、表单、弹窗等后台组件。' },
      { name: 'Vite', tag: '基础项目', role: '新建 Vue 3 项目的脚手架与开发打包工具。' },
      { name: 'ECharts · ECharts-GL', tag: '前端拓展', role: '制作 2D 数据图表与 3D WebGL 可视化图表。' },
      { name: 'Three.js', tag: '前端拓展', role: '构建网页 3D 场景、三维模型展示与交互。' },
    ],
  },
  {
    id: 'backend',
    title: '后端技术栈',
    desc: '先用 Node.js + MySQL 本地跑通，再拓展存储与服务器部署。',
    items: [
      { name: 'Node.js', tag: '基础项目', role: '编写后端接口、登录鉴权与图书借还逻辑。' },
      { name: 'MySQL', tag: '基础项目', role: '本地关系型数据库，存储用户、图书与借阅表。' },
      { name: 'MongoDB', tag: '后端拓展', role: '文档型数据库，适合灵活存储图书与嵌套借阅记录。' },
      { name: 'MinIO', tag: '后端拓展', role: '对象存储服务，专门用来保存用户头像和图书封面。' },
      { name: '部署服务器', tag: '后端拓展', role: '通过 Linux、Nginx、Docker 把项目上线到公网服务器。' },
    ],
  },
];
