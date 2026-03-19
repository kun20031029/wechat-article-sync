# WeChat Article Sync

将 Markdown 文章同步到微信公众号。

## 依赖安装

**首先需要安装 baoyu-post-to-wechat skill**:

```bash
# 在 OpenClaw workspace 中
cd ~/.openclaw/workspace/skills
npx -y skills add jimliu/baoyu-skills
```

或者手动克隆：
```bash
git clone https://github.com/JimLiu/baoyu-skills.git
```

## 环境配置

在 `~/.baoyu-skills/.env` 或项目 `.baoyu-skills/.env` 中配置：

```
WECHAT_APP_ID=你的AppID
WECHAT_APP_SECRET=你的AppSecret
```

## 使用方法

```bash
# 文生图
bun run scripts/wechat-article-sync.ts --markdown article.md --title "标题" --author "作者" --submit
```

## 参数说明

| 参数 | 说明 |
|------|------|
| --markdown | Markdown 文件路径 |
| --title | 文章标题 |
| --author | 作者名称 |
| --submit | 保存到草稿箱（必加） |
| --theme | 主题: default, grace, simple, modern |

## 示例

```bash
# 发布文章
bun run scripts/wechat-article-sync.ts \
  --markdown "我的文章.md" \
  --title "我的文章标题" \
  --author "Kane" \
  --submit
```