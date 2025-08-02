# 项目代号 "Orion"：下一代个人主页开发文档总纲

## 📋 项目概述

### 🎯 项目愿景
打造一个现代化、高度可定制、内容驱动的单页面个人主页。核心是提供一个类似 Notion 的动态内容块系统，用户可以通过简单的链接粘贴，自动生成丰富的嵌入式内容卡片，优雅地展示作品、思想和链接。

### ✨ 核心功能
- **单页面布局 (SPA):** 快速、流畅的单页面应用体验
- **动态内容块:** 支持文本、标题、列表、图片等基础内容块
- **智能链接嵌入:** 项目核心。粘贴链接后，系统自动抓取元数据（og:tags）生成预览卡片，并对特定服务（如 YouTube, Bilibili, Figma, CodePen, GitHub Gist）提供深度 `<iframe>` 嵌入支持

### 👥 目标用户
- **开发者:** 展示 GitHub 项目、技术博客、代码片段
- **设计师:** 嵌入 Figma、Dribbble 作品集
- **内容创作者:** 聚合发布的视频、文章、播客
- **学生与求职者:** 制作新颖、内容丰富的在线简历

### 📊 成功指标
- **性能:** 首次内容加载时间 (LCP) < 2.5s
- **功能:** 成功支持至少 5 种主流服务的 `<iframe>` 嵌入
- **体验:** 用户可以通过简单的"粘贴"动作完成 90% 以上的链接嵌入操作

## 🛠 技术栈选型

### 前端框架
**推荐方案: Next.js + React**
```javascript
// 技术栈组合
{
  "framework": "Next.js 14",
  "ui": "React 18",
  "styling": "Tailwind CSS",
  "components": "shadcn/ui",
  "deployment": "Vercel"
}
```

**优势:**
- 生态强大，组件化思想与内容块系统完美契合
- Next.js 提供 SSR/SSG 能力，对 SEO 友好
- 轻松构建 API Routes 来实现元数据抓取

### 核心依赖
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "tailwindcss": "^3.3.0",
    "cheerio": "^1.0.0-rc.12",
    "node-fetch": "^3.3.0",
    "lucide-react": "^0.284.0"
  }
}
```

## 🏗 项目结构

```
personalWeb/
├── components/
│   ├── ui/                    # shadcn/ui 组件
│   ├── blocks/                # 内容块组件
│   │   ├── TextBlock.tsx
│   │   ├── LinkPreview.tsx
│   │   └── EmbedBlock.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── editor/
│       └── ContentEditor.tsx
├── pages/
│   ├── api/
│   │   └── metadata.ts        # 元数据抓取 API
│   ├── _app.tsx
│   └── index.tsx
├── lib/
│   ├── metadata-extractor.ts  # 元数据提取工具
│   ├── embed-parser.ts        # 嵌入链接解析器
│   └── utils.ts
├── styles/
│   └── globals.css
├── data/
│   └── content.json           # 内容配置文件
└── public/
    └── assets/
```

## 🔧 核心功能实现

### 1. 智能链接嵌入系统

#### 1.1 链接解析流程
```mermaid
graph TD
    A[用户粘贴URL] --> B{前端预检}
    B -->|白名单服务| C[直接iframe嵌入]
    B -->|通用链接| D[调用元数据API]
    D --> E[后端抓取og:tags]
    E --> F[返回JSON数据]
    F --> G[渲染预览卡片]
```

#### 1.2 支持的服务类型

**深度嵌入 (iframe):**
- YouTube: `https://www.youtube.com/watch?v=*`
- Bilibili: `https://www.bilibili.com/video/*`
- Figma: `https://www.figma.com/file/*`
- CodePen: `https://codepen.io/*/pen/*`
- GitHub Gist: `https://gist.github.com/*`

**预览卡片 (Metadata):**
- 任何拥有 Open Graph 标签的通用网页链接

### 2. 元数据抓取 API

```typescript
// pages/api/metadata.ts
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { url } = req.query;
  
  try {
    // 安全检查：白名单域名
    if (!isAllowedDomain(url as string)) {
      return res.status(400).json({ error: 'Domain not allowed' });
    }
    
    const metadata = await extractMetadata(url as string);
    res.status(200).json(metadata);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch metadata' });
  }
}
```

### 3. 响应式布局系统

```css
/* 移动端优先设计 */
.content-container {
  @apply w-full max-w-2xl mx-auto px-4;
}

.content-block {
  @apply mb-6 rounded-lg border border-gray-200 dark:border-gray-700;
}

/* 桌面端适配 */
@media (min-width: 768px) {
  .content-container {
    @apply max-w-4xl px-8;
  }
}
```

## 📱 功能需求详细说明

### 2.1 页面布局与设计
- **响应式设计:** 移动端优先，桌面端优雅兼容
- **基础信息区:** 头像、姓名、简介、社交媒体链接
- **内容展示区:** 单列流式布局的动态内容块容器
- **主题切换:** 浅色/深色模式一键切换

### 2.2 内容块类型
```typescript
interface ContentBlock {
  id: string;
  type: 'text' | 'heading' | 'image' | 'link' | 'embed';
  content: any;
  metadata?: {
    createdAt: string;
    updatedAt: string;
  };
}
```

### 2.3 嵌入组件规范
```typescript
interface EmbedProps {
  url: string;
  title?: string;
  description?: string;
  thumbnail?: string;
  provider: 'youtube' | 'bilibili' | 'figma' | 'codepen' | 'generic';
}
```

## 🚀 开发路线图

### Phase 1: MVP (最小可行产品) - 2周
- [x] 搭建 Next.js 项目框架
- [x] 实现基础 UI 布局
- [ ] 完成 YouTube 嵌入功能
- [ ] 实现通用链接预览卡片
- [ ] 创建元数据抓取 API
- [ ] 实现主题切换功能
- [ ] Vercel 部署

### Phase 2: 功能增强 - 3周
- [ ] 扩展更多服务的 iframe 嵌入支持
- [ ] 实现内容配置文件驱动
- [ ] 添加加载状态和骨架屏
- [ ] 响应式设计优化
- [ ] 性能优化

### Phase 3: 高级功能 - 4周
- [ ] 集成可视化编辑器
- [ ] 本地存储功能
- [ ] 内容块拖拽排序
- [ ] 动画与过渡效果
- [ ] SEO 优化

## 🔐 安全考虑

### SSRF 防护
```typescript
const ALLOWED_DOMAINS = [
  'youtube.com',
  'youtu.be',
  'bilibili.com',
  'figma.com',
  'codepen.io',
  'github.com'
];

function isAllowedDomain(url: string): boolean {
  try {
    const domain = new URL(url).hostname;
    return ALLOWED_DOMAINS.some(allowed => 
      domain === allowed || domain.endsWith(`.${allowed}`)
    );
  } catch {
    return false;
  }
}
```

### 请求限制
- 设置请求超时时间：5秒
- 限制响应体大小：1MB
- 实现速率限制：每分钟最多10次请求

## 📊 性能优化策略

### 1. 代码分割
```typescript
// 动态导入重型组件
const EmbedBlock = dynamic(() => import('./EmbedBlock'), {
  loading: () => <EmbedSkeleton />
});
```

### 2. 图片优化
```jsx
import Image from 'next/image';

<Image
  src={thumbnail}
  alt={title}
  width={400}
  height={300}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### 3. 缓存策略
- 元数据缓存：24小时
- 静态资源缓存：1年
- API 响应缓存：1小时

## 🧪 测试策略

### 单元测试
```bash
npm run test              # 运行所有测试
npm run test:watch        # 监听模式
npm run test:coverage     # 覆盖率报告
```

### E2E 测试
```typescript
// 测试链接嵌入功能
test('should embed YouTube video', async () => {
  const url = 'https://youtube.com/watch?v=example';
  const result = await embedParser.parse(url);
  expect(result.type).toBe('youtube');
  expect(result.embedUrl).toContain('embed');
});
```

## 📦 部署配置

### Vercel 配置
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "functions": {
    "pages/api/metadata.ts": {
      "maxDuration": 10
    }
  }
}
```

### 环境变量
```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://yoursite.vercel.app
METADATA_API_KEY=your_api_key_here
```

## 🤝 贡献指南

### 开发流程
1. Fork 项目仓库
2. 创建功能分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add amazing feature'`
4. 推送分支：`git push origin feature/amazing-feature`
5. 提交 Pull Request

### 代码规范
- 使用 ESLint + Prettier
- 遵循 TypeScript 严格模式
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case

## 📚 相关资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [shadcn/ui 组件库](https://ui.shadcn.com/)
- [Open Graph 协议](https://ogp.me/)

---

**项目状态:** 🚧 开发中  
**最后更新:** 2024年1月  
**维护者:** tangjiang