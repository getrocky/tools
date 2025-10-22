# Markdown Keynote Slides

一个将 Markdown 内容自动转换为精美 web slides 的演示工具，采用 Apple/小米科技发布会的视觉风格。

## ✨ 核心特性

### 视觉设计
- **极简主义布局**：大量留白，聚焦核心内容
- **大字体层级**：主标题 60-80px，副标题 36-48px，正文 24-32px
- **渐变配色**：深空灰/纯白背景，蓝紫渐变强调色
- **流畅动画**：Slide 切换使用弹性动画，内容逐条淡入
- **优雅字体**：苹方/思源黑体（中文）+ SF Pro Display / Roboto（英文）

### 功能亮点
- ✅ Markdown 自动解析为独立 slides
- ✅ 支持列表、引用、强调等标准语法
- ✅ 智能识别并高亮数字、金额、百分比
- ✅ 关键词自动标注（TAB、ROI、GMV 等）
- ✅ 图表占位符 `[CHART:名称]`
- ✅ 键盘快捷键导航（← → 切页，O 总览，F 全屏，ESC 退出）
- ✅ 触摸手势左右滑动
- ✅ 进度指示器点击跳转
- ✅ 缩略图网格总览模式
- ✅ URL 锚点分享特定页面
- ✅ 响应式布局（手机、平板、桌面）
- ✅ 打印友好样式（导出 PDF）
- ✅ 实时 Markdown 编辑器

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

在浏览器访问 http://localhost:5173

### 构建生产版本
```bash
npm run build
```

构建产物会生成在 `dist` 目录，可直接部署到静态托管服务（GitHub Pages、Vercel、Netlify 等）。

### 预览构建版本
```bash
npm run preview
```

## 📝 使用指南

### 基础语法

**创建 Slide**：使用 Markdown 标题（#、##、###）自动分割 slides

```markdown
# 主标题 (Level 1)
这是第一页的内容

## 副标题 (Level 2)
这是第二页的内容

### 小标题 (Level 3)
这是第三页的内容
```

**列表**：
```markdown
## 核心功能
- 功能 A：描述内容
- 功能 B：描述内容
  - 子功能 B1
  - 子功能 B2
```

**引用**：
```markdown
> 这是一段引用内容，适合展示口号、愿景等
```

**强调**：
```markdown
- 普通文本
- **粗体强调**
- *斜体强调*
```

**图表占位符**：
```markdown
[CHART:收入趋势图]
```

### 自动高亮规则

工具会自动识别并高亮以下内容：

- **数字**：`18%`、`¥3,280`、`2.36 亿`、`52,300 台`
- **关键词**：TAB、利润、消耗、ROI、GMV、NPS、SKU
- **示例效果**：
  - TAB3-B/C 总体收入达到 **2.36 亿**，季度环比增长 **18%**
  - 平均客单价 **¥3,280**，利润贡献 **4,200 万**
  - 农场业务 **GMV** 达成率 **127%**

### 键盘快捷键

| 按键 | 功能 |
|------|------|
| `← / →` | 上一页 / 下一页 |
| `↑ / ↓` | 上一页 / 下一页 |
| `空格` | 下一页 |
| `O` | 切换总览模式 |
| `F` | 全屏演示 |
| `ESC` | 退出全屏 / 退出总览模式 |
| `Home` | 跳转到第一页 |
| `End` | 跳转到最后一页 |

### 编辑内容

1. 点击顶部导航栏的 **"编辑 Markdown"** 按钮
2. 在编辑器中输入或粘贴 Markdown 内容
3. 点击 **"关闭"** 按钮，slides 会实时更新

### 导出 PDF

1. 点击顶部导航栏的 **"导出 PDF"** 按钮
2. 在打印预览中选择 "另存为 PDF"
3. 每个 slide 会自动分页

## 🎨 自定义样式

### 修改配色

编辑 `src/styles/global.css` 中的 CSS 变量：

```css
:root {
  --color-bg-dark: #000000;           /* 背景色 */
  --color-text-light: #ffffff;        /* 文字颜色 */
  --color-accent-blue: #0071e3;       /* 强调色 */
  --color-gradient-1: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### 调整字体大小

编辑 `src/styles/slide.css`：

```css
.slide-title-level-1 {
  font-size: clamp(48px, 6vw, 80px);  /* 最小值, 响应式, 最大值 */
}
```

### 修改动画效果

编辑 `src/components/Slide.tsx` 中的 `variants` 配置：

```typescript
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
}
```

## 📦 项目结构

```
md-to-slides/
├── src/
│   ├── components/          # React 组件
│   │   ├── Slide.tsx        # 单个 slide 组件
│   │   ├── ProgressIndicator.tsx  # 进度指示器
│   │   ├── OverviewGrid.tsx # 总览网格
│   │   ├── ControlPanel.tsx # 顶部控制面板
│   │   └── MarkdownEditor.tsx # Markdown 编辑器
│   ├── styles/              # 样式文件
│   │   ├── global.css       # 全局样式和 CSS 变量
│   │   ├── slide.css        # Slide 样式
│   │   ├── progress.css     # 进度指示器样式
│   │   ├── overview.css     # 总览模式样式
│   │   ├── control-panel.css # 控制面板样式
│   │   └── markdown-editor.css # 编辑器样式
│   ├── utils/
│   │   └── markdownParser.ts # Markdown 解析工具
│   ├── data/
│   │   └── sampleContent.ts  # 示例内容
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 应用入口
│   └── vite-env.d.ts        # TypeScript 类型定义
├── index.html               # HTML 模板
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript 配置
├── vite.config.ts           # Vite 配置
└── README.md                # 项目文档
```

## 🛠️ 技术栈

- **框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **Markdown 解析**：marked.js
- **动画库**：Framer Motion
- **样式方案**：CSS Modules + CSS Variables
- **字体**：Google Fonts (Roboto) + 系统字体（苹方/思源黑体）

## 📱 响应式设计

- **桌面**：1920x1080 及以上，最佳体验
- **平板**：768px - 1024px，自适应布局
- **手机**：375px - 768px，触摸优化
- **投影仪**：16:9 宽屏比例

## 🎯 最佳实践

1. **每页内容不要过多**：建议每页不超过 6 个要点
2. **善用标题层级**：# 用于章节标题，## 用于主题标题，### 用于细节标题
3. **数据可视化**：重要数据使用图表占位符，后续可替换为真实图表
4. **保持一致性**：相同层级的内容使用相同的标题级别
5. **测试打印效果**：导出 PDF 前先预览，确保分页合理

## 📄 示例内容

项目内置了一个季度业务复盘的示例 Markdown（`src/data/sampleContent.ts`），展示了：

- 业务大盘数据概览
- 数据拆解与分析
- 关键驱动因素
- 团队协作成果
- 业务难点卡点
- 职业发展路径

点击 "编辑 Markdown" 可查看完整内容格式。

## 🔧 开发指南

### 添加新的关键词高亮

编辑 `src/utils/markdownParser.ts`：

```typescript
const keywords = ['TAB', '利润', '消耗', 'ROI', 'GMV', 'NPS', 'SKU', '你的关键词']
```

### 自定义图表占位符样式

编辑 `src/styles/slide.css` 中的 `.chart-placeholder` 类。

### 扩展 Markdown 语法

在 `src/utils/markdownParser.ts` 的 `enhanceContentForDisplay` 函数中添加自定义正则替换。

## 📝 License

MIT License

## 🙏 致谢

灵感来源于 Apple Keynote、小米发布会、reveal.js 等优秀演示工具。

---

**Made with ❤️ for beautiful presentations**
