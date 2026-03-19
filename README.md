# WeChat Article Sync

微信公众号文章同步工具，支持将 Markdown 文章直接发布到微信公众号草稿箱。

## 功能

- Markdown 文章一键发布到微信公众号
- 支持多种主题（default, grace, simple, modern）
- 自动处理图片上传

## 安装

### 1. 安装依赖 skill

```bash
cd ~/.openclaw/workspace/skills
npx -y skills add jimliu/baoyu-skills
```

或者手动克隆：
```bash
git clone https://github.com/JimLiu/baoyu-skills.git
```

### 2. 配置微信公众号 API

在 `~/.baoyu-skills/.env` 或项目 `.baoyu-skills/.env` 中配置：

```bash
WECHAT_APP_ID=你的AppID
WECHAT_APP_SECRET=你的AppSecret
```

获取方式：登录 https://mp.weixin.qq.com → 开发 → 基本配置

## 使用

```bash
# 基本用法
cd ~/.openclaw/workspace/skills/wechat-article-sync
bun run scripts/main.ts --markdown /path/to/article.md --title "文章标题" --author "作者" --submit

# 带摘要
bun run scripts/main.ts --markdown article.md --title "标题" --author "作者" --summary "摘要" --submit

# 指定主题
bun run scripts/main.ts --markdown article.md --title "标题" --author "作者" --theme grace --submit
```

## 参数说明

| 参数 | 简写 | 说明 | 必需 |
|------|------|------|------|
| --markdown | -m | Markdown 文件路径 | 是 |
| --title | -t | 文章标题 | 是 |
| --author | -a | 作者名称 | 是 |
| --summary | -s | 文章摘要 | 否 |
| --theme | -h | 主题 (default/grace/simple/modern) | 否 |
| --submit | - | 保存到草稿箱 | 是 |

## 图片注意事项

- 图片文件名不能包含空格
- 图片应放在 Markdown 文件同级目录

## 故障排除

| 问题 | 解决方案 |
|------|----------|
| 找不到 baoyu-post-to-wechat | 运行 `npx -y skills add jimliu/baoyu-skills` |
| API 凭证错误 | 检查 .env 中的 AppID 和 AppSecret |
| 未登录 | 首次运行需要扫码登录微信公众号 |

## 许可证

MIT