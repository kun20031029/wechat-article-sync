#!/usr/bin/env npx

import { parseArgs } from "util";
import { join, dirname, basename, extname } from "path";
import { existsSync } from "fs";
import { spawn } from "child_process";

function getBunX(): string {
  const bunPath = process.env.BUN_PATH || "bun";
  try {
    require("child_process").execSync(`${bunPath} --version`, { stdio: "ignore" });
    return bunPath;
  } catch {
    return "npx -y bun";
  }
}

function findBaoyuScript(): string | null {
  const searchPaths = [
    join(process.cwd(), "skills", "baoyu-post-to-wechat", "scripts", "wechat-article.ts"),
    join(process.cwd(), "baoyu-post-to-wechat", "scripts", "wechat-article.ts"),
    join(dirname(process.cwd()), "skills", "baoyu-post-to-wechat", "scripts", "wechat-article.ts"),
    join(process.env.HOME || "", ".openclaw", "workspace", "skills", "baoyu-post-to-wechat", "scripts", "wechat-article.ts"),
    join(process.env.HOME || "", ".claude", "skills", "baoyu-post-to-wechat", "scripts", "wechat-article.ts"),
  ];

  for (const p of searchPaths) {
    if (existsSync(p)) {
      return p;
    }
  }
  return null;
}

async function main() {
  const { values, positionals } = parseArgs({
    options: {
      markdown: { type: "string", short: "m" },
      title: { type: "string", short: "t" },
      author: { type: "string", short: "a" },
      summary: { type: "string", short: "s" },
      theme: { type: "string", short: "h", default: "simple" },
      submit: { type: "boolean", default: false },
      help: { type: "boolean", default: false }
    },
    allowPositionals: true
  });

  if (values.help) {
    console.log(`
WeChat Article Sync - 将 Markdown 文章同步到微信公众号

用法:
  bun run scripts/main.ts --markdown <文件> [选项]
  或
  npx -y bun run scripts/main.ts --markdown <文件> [选项]

选项:
  -m, --markdown <文件>   Markdown 文件路径（必填）
  -t, --title <标题>      文章标题
  -a, --author <作者>     作者名称
  -s, --summary <摘要>    文章摘要
  -h, --theme <主题>      主题: default, grace, simple, modern (默认: simple)
  --submit                保存到草稿箱（必加）

示例:
  bun run scripts/main.ts --markdown article.md --title "我的文章" --author "Kane" --submit
`);
    process.exit(0);
  }

  const mdPath = values.markdown || positionals[0];
  
  if (!mdPath) {
    console.error("错误: 请指定 Markdown 文件路径 (--markdown)");
    process.exit(1);
  }

  if (!existsSync(mdPath)) {
    console.error(`错误: 文件不存在: ${mdPath}`);
    process.exit(1);
  }

  const baoyuScript = findBaoyuScript();
  
  if (!baoyuScript) {
    console.error(`
错误: 找不到 baoyu-post-to-wechat 脚本

请先安装 baoyu-skills:
  cd ~/.openclaw/workspace/skills
  npx -y skills add jimliu/baoyu-skills

或者手动克隆:
  git clone https://github.com/JimLiu/baoyu-skills.git
`);
    process.exit(1);
  }

  console.log(`\n📝 Markdown: ${mdPath}`);
  console.log(`📄 使用 baoyu-post-to-wechat: ${baoyuScript}\n`);

  const bunX = getBunX();
  const args = ["run", baoyuScript, "--markdown", mdPath];
  
  if (values.title) args.push("--title", values.title);
  if (values.author) args.push("--author", values.author);
  if (values.summary) args.push("--summary", values.summary);
  if (values.theme) args.push("--theme", values.theme);
  if (values.submit) args.push("--submit");

  console.log(`🚀 执行: ${bunX} ${args.join(" ")}\n`);

  return new Promise((resolve, reject) => {
    const proc = spawn(bunX, args, { stdio: "inherit" });
    proc.on("close", (code) => {
      if (code === 0) {
        console.log("\n✅ 发布完成！");
        resolve(0);
      } else {
        reject(new Error(`Process exited with code ${code}`));
      }
    });
  });
}

main().catch((e) => {
  console.error("错误:", e);
  process.exit(1);
});