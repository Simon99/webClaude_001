# 部署指南

## 🚀 部署到 GitHub Pages

由于权限限制，无法在Web Claude Code中直接部署。请按照以下步骤操作：

### 方法 1: 使用 GitHub Actions（推荐）

1. **启用 GitHub Pages**
   - 访问你的仓库: https://github.com/Simon99/webClaude_001
   - 点击 `Settings` -> `Pages`
   - 在 `Source` 下选择 `GitHub Actions`

2. **创建工作流文件**
   - 在仓库中创建 `.github/workflows/deploy.yml` 文件
   - 复制以下内容：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
      - master
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

3. **提交并推送**
   - 提交这个文件到main分支
   - GitHub Actions会自动构建和部署

4. **访问你的网站**
   - 部署完成后，访问: https://simon99.github.io/webClaude_001/

### 方法 2: 本地部署

如果你在本地环境工作：

1. **克隆仓库**
```bash
git clone https://github.com/Simon99/webClaude_001.git
cd webClaude_001
```

2. **安装依赖**
```bash
npm install
```

3. **部署到 GitHub Pages**
```bash
npm run deploy
```

4. **配置 GitHub Pages**
   - 访问仓库的 Settings -> Pages
   - 将 Source 设置为 `gh-pages` 分支
   - 保存设置

5. **访问网站**
   - 几分钟后访问: https://simon99.github.io/webClaude_001/

### 方法 3: 合并 PR 后自动部署

1. **合并当前PR**
   - 将 `claude/chinese-map-history-han-tang-011CUxWeraqc1EemAZzWygBL` 分支合并到 main

2. **在 main 分支添加 GitHub Actions**
   - 按照方法1的步骤2创建工作流文件

3. **自动部署**
   - 每次推送到 main 分支都会自动部署

## 📝 注意事项

- 确保在 GitHub 仓库设置中启用了 GitHub Pages
- 第一次部署可能需要几分钟才能看到效果
- 访问地址: https://simon99.github.io/webClaude_001/
- 如果使用自定义域名，需要在 `public/` 目录下添加 `CNAME` 文件

## 🔧 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## ❓ 故障排除

### 页面显示空白
- 检查浏览器控制台是否有错误
- 确认 `vite.config.js` 中的 `base` 路径正确

### 部署失败
- 检查 GitHub Actions 日志
- 确认有正确的权限设置
- 验证 package.json 中的脚本配置

### 样式或资源加载失败
- 确保使用了相对路径
- 检查 `base` 配置是否与仓库名匹配
