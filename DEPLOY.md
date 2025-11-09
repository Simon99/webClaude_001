# 部署指南

## 🚀 快速部署到 GitHub Pages

本项目已配置好所有部署文件，只需几步即可上线！

### ✨ 推荐方法：从 docs 目录部署（3步完成）

1. **合并代码到 main 分支**
   ```bash
   # 在GitHub上合并当前PR，或在本地执行：
   git checkout main
   git merge claude/chinese-map-history-han-tang-011CUxWeraqc1EemAZzWygBL
   git push
   ```

2. **在 GitHub 启用 Pages**
   - 访问: https://github.com/Simon99/webClaude_001/settings/pages
   - **Source**: 选择 `Deploy from a branch`
   - **Branch**: 选择 `main` 分支
   - **Folder**: 选择 `/docs` 目录
   - 点击 `Save`

3. **访问你的网站**
   - 等待1-2分钟
   - 访问: https://simon99.github.io/webClaude_001/

完成！你的历史地图应用已经在线了！

---

## 📝 其他部署方法

### 方法 2: 使用 GitHub Actions（自动化）

如果你想每次push到main时自动部署：

1. 在仓库中创建文件 `.github/workflows/deploy.yml`
2. 粘贴以下内容：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main, master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: Install and Build
        run: |
          npm ci
          npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './docs'

      - name: Deploy
        uses: actions/deploy-pages@v4
```

3. 在 GitHub Pages 设置中选择 `GitHub Actions` 作为 Source

### 方法 3: 本地手动部署（使用 gh-pages）

如果在本地环境：

```bash
# 克隆仓库
git clone https://github.com/Simon99/webClaude_001.git
cd webClaude_001

# 安装依赖
npm install

# 部署
npm run deploy
```

然后在 GitHub Pages 设置中选择 `gh-pages` 分支。

---

## 🔧 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
# 访问 http://localhost:5173

# 构建生产版本
npm run build
# 输出到 docs/ 目录

# 预览生产构建
npm run preview
```

---

## ❓ 常见问题

### Q: 页面显示404
A:
- 确认 GitHub Pages 已启用
- 检查设置的分支和目录是否正确
- 等待几分钟让 GitHub 处理部署

### Q: 页面空白或资源加载失败
A:
- 检查浏览器控制台错误
- 确认 `vite.config.js` 中的 `base` 路径设置为 `/webClaude_001/`

### Q: 修改代码后没有更新
A:
- 重新构建: `npm run build`
- 提交并推送 docs 目录
- 或等待 GitHub Actions 自动构建（如果已配置）

### Q: GitHub Actions 部署失败
A:
- 检查 Actions 日志查看具体错误
- 确认有 Pages 的写权限
- 验证 workflow 文件语法正确

---

## 📦 项目文件说明

- `docs/` - 构建输出目录（用于 GitHub Pages）
- `dist/` - 备用构建目录（已忽略）
- `vite.config.js` - 配置了 base 路径和输出目录
- `package.json` - 包含 deploy 脚本

---

## 🎉 部署成功后

访问 https://simon99.github.io/webClaude_001/ 即可查看：

- 交互式时间轴
- 动态版图展示
- 15个历史时期
- 完整的历史信息

享受探索中国历史的旅程！
