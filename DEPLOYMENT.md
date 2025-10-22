# 部署指南

本文档介绍如何将信息流广告季度复盘网页部署到各种平台。

## 📋 前置条件

确保你已经：
- 安装 Node.js (v18 或更高版本)
- 克隆或下载本仓库
- 运行 `npm install` 安装依赖

## 🏗️ 构建生产版本

```bash
npm run build
```

构建完成后，生产文件将输出到 `dist/` 目录。

## 🚀 部署选项

### 1. Vercel (推荐)

Vercel 提供了最简单的部署流程，特别适合 React + Vite 项目。

#### 方式 A：通过 Git 集成 (推荐)

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [Vercel](https://vercel.com) 注册账号
3. 点击 "Import Project"
4. 选择你的仓库
5. Vercel 会自动检测 Vite 项目并配置构建设置
6. 点击 "Deploy"

#### 方式 B：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 在项目目录中运行
vercel

# 生产部署
vercel --prod
```

### 2. Netlify

#### 方式 A：通过 Git 集成

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [Netlify](https://netlify.com) 注册账号
3. 点击 "Add new site" > "Import an existing project"
4. 选择你的仓库
5. 配置构建设置：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. 点击 "Deploy site"

#### 方式 B：使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 构建项目
npm run build

# 部署
netlify deploy --prod --dir=dist
```

### 3. GitHub Pages

1. 更新 `vite.config.ts`，添加 base 路径：

```ts
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
});
```

2. 安装 `gh-pages` 包：

```bash
npm install -D gh-pages
```

3. 在 `package.json` 中添加部署脚本：

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

4. 部署：

```bash
npm run deploy
```

5. 在 GitHub 仓库设置中，启用 GitHub Pages，选择 `gh-pages` 分支。

### 4. Cloudflare Pages

#### 方式 A：通过 Git 集成

1. 将代码推送到 GitHub/GitLab
2. 在 [Cloudflare Pages](https://pages.cloudflare.com) 注册账号
3. 点击 "Create a project"
4. 选择你的仓库
5. 配置构建设置：
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: (留空)
6. 点击 "Save and Deploy"

#### 方式 B：使用 Wrangler CLI

```bash
# 安装 Wrangler
npm install -g wrangler

# 构建项目
npm run build

# 发布
npx wrangler pages publish dist
```

### 5. AWS S3 + CloudFront

1. 构建项目：

```bash
npm run build
```

2. 创建 S3 存储桶并启用静态网站托管

3. 上传 `dist/` 目录中的所有文件到 S3

4. 配置 CloudFront 分发：
   - Origin: S3 存储桶
   - Default Root Object: `index.html`
   - Error Pages: 配置 404 重定向到 `index.html`

5. 使用 AWS CLI 部署 (可选)：

```bash
aws s3 sync dist/ s3://your-bucket-name --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### 6. Docker 部署

创建 `Dockerfile`:

```dockerfile
# 构建阶段
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 生产阶段
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

创建 `nginx.conf`:

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

构建和运行：

```bash
docker build -t infoflow-retro .
docker run -p 8080:80 infoflow-retro
```

### 7. 传统服务器 (Nginx/Apache)

#### Nginx

1. 构建项目：

```bash
npm run build
```

2. 将 `dist/` 目录上传到服务器

3. 配置 Nginx：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # 缓存静态资源
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

4. 重启 Nginx：

```bash
sudo nginx -t
sudo systemctl reload nginx
```

#### Apache

1. 构建并上传 `dist/` 目录

2. 在 `dist/` 目录创建 `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 🔧 环境变量配置

如果需要针对不同环境配置不同的参数，可以使用环境变量：

1. 创建 `.env.production`:

```env
VITE_API_URL=https://api.production.com
VITE_ANALYTICS_ID=your-analytics-id
```

2. 在代码中使用：

```ts
const apiUrl = import.meta.env.VITE_API_URL;
```

## 📊 性能优化建议

### 1. 启用 GZIP/Brotli 压缩

大多数现代托管平台默认启用，如果自建服务器需手动配置。

### 2. 配置 CDN

使用 CDN 加速静态资源加载：
- Cloudflare
- AWS CloudFront
- Akamai

### 3. 图片优化

- 使用 WebP 格式
- 启用懒加载
- 使用响应式图片

### 4. 代码分割

Vite 已自动进行代码分割，但可以进一步优化：

```ts
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'charts': ['recharts'],
          'animation': ['framer-motion'],
        },
      },
    },
  },
});
```

## 🔒 安全建议

1. **启用 HTTPS**: 使用 Let's Encrypt 或云服务商提供的免费证书
2. **设置安全头部**:

```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
```

3. **定期更新依赖**: 运行 `npm audit` 检查安全漏洞

## 📝 自定义域名

### Vercel/Netlify

1. 在平台设置中添加自定义域名
2. 配置 DNS 记录（通常是 A 记录或 CNAME）
3. 平台会自动配置 HTTPS

### Cloudflare Pages

1. 添加自定义域名
2. Cloudflare 会自动配置 DNS 和 HTTPS

## 🐛 常见问题

### 刷新页面出现 404

确保服务器配置了单页应用路由回退，所有路径都返回 `index.html`。

### 资源加载失败

检查 `vite.config.ts` 中的 `base` 配置是否正确。

### 构建失败

- 清除缓存：`rm -rf node_modules dist && npm install`
- 检查 Node.js 版本是否满足要求

## 📞 支持

如遇到部署问题，请查看：
- [Vite 部署文档](https://vitejs.dev/guide/static-deploy.html)
- 各托管平台的官方文档
- 项目 Issues 页面

---

**祝部署顺利！🎉**
