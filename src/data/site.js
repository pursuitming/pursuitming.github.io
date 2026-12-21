export const site = {
  name: '像素小站',
  en: 'PIXELBLOG',
  author: 'PursuitM',
  role: 'developer & pixel lover',
  email: 'hello@example.com',
  github: 'github.com/yourname',
  domain: 'blog.example.com',
  intro: '后端开发者 / 独立折腾玩家。在这里记录技术笔记、项目心得，和生活里的小发现。',
  bio: '白天写代码，晚上折腾服务器和像素画。相信好的作品是把复杂留给自己、把简单留给用户。这个博客记录我的学习笔记与项目实践，如果恰好对你有帮助，那就太好了。',
  tags: ['AI', '后端', 'Docker', '像素画']
}

export const projects = [
  { name: 'pixel-blog', desc: '这个博客本身：Vue3 + Vite 的像素风个人博客模板，支持四套主题、PWA、站内搜索与工具集。', tech: ['Vue3', 'Vite', 'Caddy', 'Docker'], seed: 3, links: [{ label: 'GitHub', url: '#' }, { label: '演示', url: '/' }] },
  { name: 'pixel-tools', desc: '纯前端开发者小工具合集：JSON 格式化、时间戳转换、Base64、颜色转换等，零依赖离线可用。', tech: ['TypeScript', 'Vite'], seed: 8, links: [{ label: '在线使用', url: '/tools' }] },
  { name: 'tiny-notes', desc: '一个支持 Markdown 与标签的轻量笔记本应用，数据保存在本地 IndexedDB，可一键导出。', tech: ['Vue3', 'IndexedDB'], seed: 15, links: [{ label: 'GitHub', url: '#' }] },
  { name: 'home-server', desc: '家庭服务器运维脚本：Docker Compose 编排、自动备份、证书续期与监控告警。', tech: ['Shell', 'Docker', 'Caddy'], seed: 21, links: [{ label: 'GitHub', url: '#' }] }
]

export const friends = [
  { name: '小明的博客', desc: '后端工程师，记录 Java 与分布式系统学习笔记。', url: 'https://example.com', seed: 2 },
  { name: 'Pixel Lab', desc: '像素画与独立游戏开发日志。', url: 'https://example.com', seed: 5 },
  { name: '慢半拍', desc: '一个热爱摄影与旅行的前端开发者。', url: 'https://example.com', seed: 9 },
  { name: 'Code & Coffee', desc: '全栈开发、开源项目与咖啡测评。', url: 'https://example.com', seed: 14 },
  { name: '木木的树洞', desc: '产品经理的日常思考与读书笔记。', url: 'https://example.com', seed: 18 },
  { name: 'Byte Bender', desc: '嵌入式与硬件折腾爱好者。', url: 'https://example.com', seed: 27 }
]

export const skills = [
  { name: 'AI 应用 / 大模型工程化', level: 9 },
  { name: '后端开发 / 服务端架构', level: 8 },
  { name: '数据库 / 缓存', level: 7 },
  { name: 'Docker / 服务器运维', level: 7 },
  { name: '像素画 / UI 设计', level: 5 },
  { name: '前端基础 / 页面开发', level: 4 }
]

export const timeline = [
  { date: '2026.12', title: '博客迁移到自己的服务器', desc: 'Docker + Caddy 部署，自动 HTTPS，告别第三方托管。' },
  { date: '2026.08', title: '开源 pixel-tools 工具集', desc: '纯前端零依赖，GitHub 收获第一批 star。' },
  { date: '2026.03', title: '开始写技术博客', desc: '第一篇文章《CSS 也能画像素画》发布。' },
  { date: '2025.11', title: '上线第一个独立项目', desc: '从想法到上线用了三周，学到了很多。' }
]

export const toolList = [
  { id: 'json', name: 'JSON 格式化', desc: '格式化、压缩与校验 JSON，错误位置一键定位。', icon: 'articles' },
  { id: 'timestamp', name: '时间戳转换', desc: 'Unix 时间戳与日期时间互转，支持秒与毫秒。', icon: 'clock' },
  { id: 'base64', name: 'Base64 编解码', desc: '文本与 Base64 互转，完整支持中文 UTF-8。', icon: 'projects' },
  { id: 'color', name: '颜色格式转换', desc: 'HEX 与 RGB、HSL 互转并预览颜色。', icon: 'star' },
  { id: 'uuid', name: 'UUID 生成', desc: '批量生成 v4 UUID，一键复制。', icon: 'tools' },
  { id: 'regex', name: '正则测试', desc: '实时匹配高亮、列出匹配结果与位置。', icon: 'search' }
]
