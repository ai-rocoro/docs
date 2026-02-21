# docs
文档中心 | Documentation Center

## 项目介绍

LLM Share Network 的官方文档中心，使用 Docusaurus 构建。

## 本地开发

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

这将在 http://localhost:3000 启动一个热重载的开发服务器。

### 构建生产版本

```bash
npm run build
```

构建产物将生成在 `build` 目录。

### 部署

文档站点通过 GitHub Actions 自动部署到 GitHub Pages。

手动部署：

```bash
npm run deploy
```

## 项目结构

```
docs/                 # 文档内容 (Markdown)
├── getting-started/  # 入门指南
├── guides/          # 使用指南
├── api/             # API 文档
├── protocol/        # 协议说明
├── sdk/             # SDK 文档
├── faq.md           # 常见问题
├── glossary.md      # 术语表
└── changelog.md    # 更新日志
```

## 贡献

欢迎提交 PR 来改进文档。请确保您的更改符合项目的文档风格指南。

## 许可证

MIT License - 请参阅 LICENSE 文件了解更多详情。
