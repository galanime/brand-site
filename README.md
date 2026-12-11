# brand-site

**让 AI 帮你把 UI 做得更好看。** 把现有页面交给编程 Agent，让它调整排版、配色、留白和图片，为重要操作加上合适的动效。也可以从零设计一个新页面。

[安装技能](#安装) · [下载纯技能包](https://github.com/galanime/brand-site/releases/latest/download/brand-site-skill.zip) · [查看指令源码](skills/brand-site/SKILL.md) · [在线效果示例](https://galanime.github.io/brand-site/)

![brand-site：让 AI 帮你把 UI 做得更好看](media/brand-site-cover.png)

## 安装

安装内容只有 `brand-site/SKILL.md`。选择你使用的 Agent，执行对应命令。以下命令适用于 macOS、Linux 和 WSL。也可以下载上方的纯技能包，解压后把 `brand-site` 文件夹放入对应的 skills 目录。

**也可以直接让 Agent 安装。** 将下面这段发给有联网和文件写入能力的本地 Agent：

```text
请把 brand-site 安装到你自己的个人技能目录。只下载下面的 SKILL.md，
保存为 brand-site/SKILL.md。安装后告诉我实际保存路径和调用方式。
https://raw.githubusercontent.com/galanime/brand-site/main/skills/brand-site/SKILL.md
```

### Codex

```sh
skill_dir="$HOME/.agents/skills/brand-site"
mkdir -p "$skill_dir" && tmp_file=$(mktemp "$skill_dir/.install.XXXXXX") &&
  curl -fsSL --retry 2 https://raw.githubusercontent.com/galanime/brand-site/main/skills/brand-site/SKILL.md -o "$tmp_file" &&
  mv "$tmp_file" "$skill_dir/SKILL.md"
```

在项目对话中输入 `$brand-site 帮我美化当前页面`。 [官方技能目录说明](https://developers.openai.com/codex/skills/)

### Claude Code

```sh
skill_dir="$HOME/.claude/skills/brand-site"
mkdir -p "$skill_dir" && tmp_file=$(mktemp "$skill_dir/.install.XXXXXX") &&
  curl -fsSL --retry 2 https://raw.githubusercontent.com/galanime/brand-site/main/skills/brand-site/SKILL.md -o "$tmp_file" &&
  mv "$tmp_file" "$skill_dir/SKILL.md"
```

在 Claude Code 中输入 `/brand-site 帮我美化当前页面`。 [官方技能目录说明](https://code.claude.com/docs/en/skills)

### Cursor

```sh
skill_dir="$HOME/.cursor/skills/brand-site"
mkdir -p "$skill_dir" && tmp_file=$(mktemp "$skill_dir/.install.XXXXXX") &&
  curl -fsSL --retry 2 https://raw.githubusercontent.com/galanime/brand-site/main/skills/brand-site/SKILL.md -o "$tmp_file" &&
  mv "$tmp_file" "$skill_dir/SKILL.md"
```

在本机 Agent 对话中从 `/` 菜单选择 `brand-site`，再指定要改的页面。 [官方技能目录说明](https://cursor.com/docs/skills)

### GitHub Copilot CLI

```sh
skill_dir="$HOME/.copilot/skills/brand-site"
mkdir -p "$skill_dir" && tmp_file=$(mktemp "$skill_dir/.install.XXXXXX") &&
  curl -fsSL --retry 2 https://raw.githubusercontent.com/galanime/brand-site/main/skills/brand-site/SKILL.md -o "$tmp_file" &&
  mv "$tmp_file" "$skill_dir/SKILL.md"
```

在 Copilot CLI 对话中输入「使用 brand-site 技能美化当前页面」。 [官方技能目录说明](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)

重新执行安装命令可更新指令。如果之前用 `git clone` 把整仓装到了技能目录，请先将那个 `brand-site` 文件夹移到技能目录以外，留存本地修改，再执行新命令。单文件更新会保留目录中的其他文件。

## 第一次使用

打开自己的前端项目，选一个最想改善的页面，告诉 Agent：

```text
帮我把这个阅读计时页面做得好看一点。现在数字、按钮和记录挤在一起。
保留计时功能，配色和排版你来定，合适的话生成一张图放进去。
改完给我看看电脑和手机上的效果。
```

Agent 会先看现有界面，找出一两个最影响观感的问题，再用真实内容改版。比如在阅读工具里，可以让大号计时数字和书封共用钴蓝色；手机先显示开始按钮，静物图排在下面。点击暂停，黄色书签收回，静止的数字和书签共同提示状态。生图和多代理协作取决于当前环境，已有图片也可以使用。

```mermaid
flowchart LR
    A["指定要改的页面"] --> B["看当前画面"]
    B --> C["调整排版、配图和动效"]
    C --> D["用桌面和手机视口对照效果"]
```

## 可选示例

「形录」是用来体验效果的示例站。它独立托管在 GitHub Pages，安装技能后可以直接在自己的项目中使用。

| 体验 | 试一试 |
| --- | --- |
| [折面 · 材质观察器](https://galanime.github.io/brand-site/inspect.html) | 在同一张图上切换全景、漆面反光与拉丝细节。 |
| [动势 · 动效试验台](https://galanime.github.io/brand-site/motion-lab.html) | 播放「落印」，拖动进度条，观察触底、压扁和回弹。 |
| [页间 · 阅读计时器](https://galanime.github.io/brand-site/folio/index.html) | 选时、开始、暂停、结束，观察书签和记录如何回应操作。 |

[![动效试验台实录](media/motion-bench.gif)](https://galanime.github.io/brand-site/motion-lab.html)

[浏览示例源码](docs/) · [单独下载离线展厅](https://github.com/galanime/brand-site/releases/download/v1.0.0/form-index.zip) · [折面生图提示词](media/fold-study-prompt.txt)

## 贡献与许可

技能本体在 [skills/brand-site/](skills/brand-site/)。改设计指令时，欢迎附一条能体现差异的提示词；反馈 UI 问题时，请附页面截图、视口宽度和复现动作。示例图像为 AI 生成的概念图，动图来自实际界面。

[提交 Issue](https://github.com/galanime/brand-site/issues) · [发起 Pull Request](https://github.com/galanime/brand-site/pulls) · [MIT License](LICENSE)
