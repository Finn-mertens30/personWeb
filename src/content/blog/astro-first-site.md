---
title: 用 Astro 搭个人网站：从空目录到上线
description: 一个前端小白的第一篇记录——从 npm create astro 到把页面推到 GitHub，中间踩的坑都写在这里。
pubDate: 2026-12-11
tags: ["学习笔记", "Astro"]
---

## 为什么选 Astro

做个人网站最常见的两种选择：要么套个现成主题（快，但学不到东西），要么上 React 全家桶（学得多，但容易卡在配置里）。

Astro 刚好在中间：

- **默认输出纯静态 HTML**，没有客户端 JS，首屏快、SEO 好
- **写文章就是写 Markdown**，不需要数据库和后台
- **想加交互时**，可以只在一个组件里用 React / Vue，不用整站重写

对一个"有点后端基础、想补前端"的人来说，最后一条最关键：我可以先只写 HTML 和 CSS，等真需要状态管理了再引入框架。

## 第一步：脚手架

```bash
npm create astro@latest .
```

注意结尾那个 `.` —— 它表示"在当前目录创建"。**我第一次就漏了它**，结果 Astro 用了默认的随机名字 `nuclear-nadir`，项目跑进了子文件夹里，后来还得把 `.git` 和 `node_modules` 一起搬出来。

提示选项记一下：模板选 **Empty**（最小模板）、TypeScript 选 **Strict**、装依赖和初始化 git 都选 **Yes**。

跑完 `npm run dev`，浏览器打开 `localhost:4321`，看到 Astro 的默认页就算成功。

## 第二步：Tailwind

```bash
npx astro add tailwind
```

它会装好 `@tailwindcss/vite` 并生成 `src/styles/global.css`：

```css
@import "tailwindcss";
```

**关键的一步**：这个文件必须在页面里 import，否则所有类名都不生效。我在 `Layout.astro` 里 import 一次，全站共用。

验证方法不是看配置文件，而是看构建产物——`npm run build` 之后去 `dist/_astro/*.css` 里搜你写过的类名，搜得到才算真的编译出来了。

## 第三步：布局

`Layout.astro` 是整个站的外壳，里面有：

- `<head>`：charset、viewport、description、title
- 导航
- `<slot />`：占位符，谁用这个布局，谁的内容就填进来

```astro
<Layout title="关于">
  <h1>关于我</h1>
</Layout>
```

`<slot />` 这个思路和后端模板引擎（Thymeleaf、Jinja）的 layout 继承是一回事，只是换了个写法。

## 第四步：把文章当数据

这一步是整个网站的转折点。不用写后台、不用建表，只要在 `src/content.config.ts` 里声明"一篇文章长什么样"：

```ts
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
  }),
});
```

然后在 `src/content/blog/` 里新建一个 `.md`，加上 frontmatter，页面就自动出现了——**加文章不需要改任何页面代码**。

字段少写一个会直接报错，并告诉你是哪个文件缺了什么。这是它比手写 HTML 强的地方。

## 还没做完的

- 部署到公网（Vercel 导入仓库就行，还没点）
- 评论区、访问统计
- 暗色模式

不着急，先把内容写起来。网站能不能活下来，取决于有没有人持续写，不取决于技术栈。

---

下一篇打算写：后端转前端，我踩过的几个思维差异。
