export const site = {
  name: 'PursuitM 的博客',
  en: 'PIXELBLOG',
  author: 'PursuitM',
  role: 'backend developer',
  email: '',
  github: 'github.com/pursuitming',
  domain: 'pursuitming.github.io',
  intro: '后端开发者 / 独立折腾玩家。在这里记录技术笔记、项目心得，和生活里的小发现。',
  bio: '白天写代码，晚上折腾服务器和像素画。相信好的作品是把复杂留给自己、把简单留给用户。这个博客记录我的学习笔记与项目实践，如果恰好对你有帮助，那就太好了。',
  tags: ['AI', '后端', 'Docker', '像素画']
}

export const projects = [
  { name: 'pixel-blog', desc: '这个博客本身：Vue3 + Vite 的像素风个人博客，支持四套主题、PWA、站内搜索、工具集与本地写作台，GitHub Pages 与 Docker 双部署。', tech: ['Vue3', 'Vite', 'Caddy', 'Docker'], seed: 3, links: [{ label: 'GitHub', url: 'https://github.com/pursuitming/pursuitming.github.io' }, { label: '在线访问', url: 'https://pursuitming.github.io/' }] }
]

export const friends = []

export const skills = [
  { name: 'AI 应用 / 大模型工程化', level: 9 },
  { name: '后端开发 / 服务端架构', level: 8 },
  { name: '数据库 / 缓存', level: 7 },
  { name: 'Docker / 服务器运维', level: 7 },
  { name: '像素画 / UI 设计', level: 5 },
  { name: '前端基础 / 页面开发', level: 4 }
]

export const timeline = [
  { date: '2026.12', title: '博客上线 GitHub Pages', desc: 'https://pursuitming.github.io/ 正式上线，push 后自动构建部署。' },
  { date: '2026.12', title: '部署到自己的服务器', desc: 'Docker + Caddy 部署在 8083 端口，保留后续迁移自定义域名的能力。' }
]

export const toolList = [
  { id: 'json', name: 'JSON 格式化', desc: '格式化、压缩与校验 JSON，错误位置一键定位。', icon: 'articles' },
  { id: 'timestamp', name: '时间戳转换', desc: 'Unix 时间戳与日期时间互转，支持秒与毫秒。', icon: 'clock' },
  { id: 'base64', name: 'Base64 编解码', desc: '文本与 Base64 互转，完整支持中文 UTF-8。', icon: 'projects' },
  { id: 'color', name: '颜色格式转换', desc: 'HEX 与 RGB、HSL 互转并预览颜色。', icon: 'star' },
  { id: 'uuid', name: 'UUID 生成', desc: '批量生成 v4 UUID，一键复制。', icon: 'tools' },
  { id: 'regex', name: '正则测试', desc: '实时匹配高亮、列出匹配结果与位置。', icon: 'search' }
]
