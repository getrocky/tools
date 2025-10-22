# 信息流广告季度复盘展示网页

一个现代化、交互式的季度复盘展示网页，采用 Apple/小米发布会级别的视觉效果和用户体验。

![Tech Stack](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Vite](https://img.shields.io/badge/Vite-7-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-blue)

## ✨ 核心特性

### 🎨 视觉设计
- **Apple/小米发布会风格**：极简设计、大字体标题、深色模式
- **毛玻璃效果（Glassmorphism）**：现代化卡片和界面元素
- **渐变色彩方案**：蓝紫渐变品牌色、高对比度配色
- **大量留白**：营造呼吸感和专业视觉效果

### 🚀 动画效果
- **页面滚动视差动画（Parallax）**：沉浸式滚动体验
- **内容渐入/滑入动画**：流畅的内容展示
- **数字滚动动画（Counting Animation）**：数据动态呈现
- **交互反馈动画**：鼠标悬停、点击等交互效果

### 📊 数据可视化
- **柱状图、折线图**：利润与消耗趋势展示
- **雷达图**：竞品对比分析
- **面积图**：历史数据趋势
- **进度条动画**：关键指标可视化
- **图表交互**：hover 显示详细数据

### 📱 响应式设计
- **桌面端**：1920px+ 完整体验
- **平板端**：768px-1920px 自适应
- **移动端**：<768px 优化布局
- **触摸手势**：移动端滑动切换

### ⌨️ 导航功能
- **键盘导航**：方向键/空格键/Page Up/Page Down 翻页
- **侧边栏导航**：Dots Navigation 快速定位
- **触摸滑动**：移动端手势支持
- **全屏模式**：演示模式支持

## 📦 技术栈

- **框架**：React 19 + TypeScript
- **构建工具**：Vite 7
- **样式框架**：Tailwind CSS 3
- **动画库**：Framer Motion
- **图表库**：Recharts
- **代码质量**：ESLint + TypeScript

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 [http://localhost:5173](http://localhost:5173) 查看效果。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 📂 项目结构

```
src/
├── components/          # 可复用组件
│   ├── DotNavigation.tsx       # 侧边栏导航组件
│   ├── MetricCard.tsx          # 指标卡片组件
│   └── PresenterControls.tsx  # 演示控制组件
├── sections/            # 页面章节组件
│   ├── CoverSection.tsx                   # 封面页
│   ├── BusinessOverviewSection.tsx        # 业务概览
│   ├── VerticalComparisonSection.tsx      # 纵向对比
│   ├── HorizontalComparisonSection.tsx    # 横向对比
│   ├── BusinessChallengesSection.tsx      # 业务难点
│   ├── TeamCollaborationSection.tsx       # 团队协作
│   ├── OptimizerCareerSection.tsx         # 职业发展
│   ├── TeamGrowthSection.tsx              # 团队成长
│   ├── PersonalReflectionSection.tsx      # 个人反思
│   └── EndSection.tsx                     # 结束页
├── hooks/               # 自定义 Hooks
│   ├── useSectionObserver.ts    # 章节滚动观察
│   ├── useKeyNavigation.ts      # 键盘导航
│   ├── useCountUp.ts            # 数字滚动动画
│   └── useSwipeNavigation.ts    # 触摸滑动导航
├── utils/               # 工具函数
│   ├── data.ts          # 数据定义
│   └── format.ts        # 格式化工具
├── types/               # TypeScript 类型定义
│   └── data.ts
├── App.tsx             # 主应用组件
├── main.tsx            # 应用入口
└── index.css           # 全局样式
```

## 📊 数据展示模块

### 业务数据

- **农场利润**：¥524,186.48
- **租机直投消耗**：¥567,979.32
- **租机综合利润**：¥534,588
- **碰一碰整体消耗**：¥574,823.62
- **碰一碰收入**：¥1,003,148.63
- **碰一碰利润**：¥428,325.01

### 主要章节

1. **封面页**：标题动画与品牌展示
2. **业务概览**：核心业务指标与趋势图表
3. **纵向对比**：B端/C端历史数据分析
4. **横向对比**：竞品市场定位雷达图
5. **业务难点**：关键卡点与攻坚方向
6. **团队协作**：产研、素材、创意团队成果
7. **职业发展**：优化师成长路径
8. **团队成长**：分裂式增长与不足反思
9. **个人反思**：战略、管理、成长
10. **结束页**：总结与展望

## 🎯 核心功能

### 滚动交互

- 自动检测当前可见章节
- 滚动触发章节动画
- 平滑滚动过渡效果

### 键盘快捷键

- `↓` / `PageDown` / `Space`：下一章节
- `↑` / `PageUp` / `Shift+Space`：上一章节
- `Home`：回到首页
- `End`：跳到最后一页

### 导航功能

- 侧边栏点击导航
- 章节标题悬停提示
- 当前章节高亮显示

### 演示控制

- 全屏模式切换
- 打印/导出 PDF 功能

## 🎨 自定义配置

### 修改颜色方案

编辑 `tailwind.config.js` 中的 `colors` 配置：

```js
colors: {
  primary: {
    DEFAULT: '#0071e3',
    dark: '#0051a8',
  },
  accent: {
    DEFAULT: '#5e5ce6',
    dark: '#4e4ccf',
  },
  // ...
}
```

### 修改数据

编辑 `src/utils/data.ts` 文件：

```ts
export const businessMetrics: BusinessMetric[] = [
  {
    label: '农场利润',
    value: 524186.48,
    unit: '¥',
    // ...
  },
  // ...
];
```

### 添加新章节

1. 在 `src/sections/` 创建新组件
2. 在 `src/App.tsx` 中导入并添加到 sections 数组
3. 在组件中添加章节内容

## 🌐 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 📝 开发建议

- 使用 Chrome DevTools 的设备模式测试响应式
- 开发时建议使用暗色主题以更好预览效果
- 动画效果在生产构建中性能更优

## 🛠️ 常见问题

### 图表不显示？

确保安装了 `recharts` 依赖：

```bash
npm install recharts
```

### 动画卡顿？

- 检查浏览器硬件加速是否开启
- 减少同时播放的动画数量
- 在生产环境构建后性能更好

### 触摸滑动不灵敏？

可以在 `src/hooks/useSwipeNavigation.ts` 中调整 `threshold` 参数。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Made with ❤️ for Team Infoflow**
