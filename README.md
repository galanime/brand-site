# [![brand-site · 为网站设计视觉、动效与层级](media/brand-site-cover.png)](https://galanime.github.io/brand-site/)

<p align="center">
  <strong>给 Codex 一份简报，让它交付一个访客能逛、能点、能用的网站。</strong><br>
  为作品集、产品展厅和交互工具设计页面，用真实素材和原创图像建立视觉风格。
</p>

<p align="center">
  <a href="https://github.com/galanime/brand-site/releases/latest"><img alt="最新发布版本" src="https://img.shields.io/github/v/release/galanime/brand-site?style=flat-square&amp;color=b73822"></a>
  <a href="LICENSE"><img alt="MIT 许可证" src="https://img.shields.io/github/license/galanime/brand-site?style=flat-square&amp;color=595951"></a>
</p>

<p align="center">
  <strong><a href="https://galanime.github.io/brand-site/">进入在线展厅</a></strong>
  &nbsp; · &nbsp; <a href="#安装">安装技能</a>
  &nbsp; · &nbsp; <a href="https://github.com/galanime/brand-site/releases/latest/download/form-index.zip">下载离线作品</a>
</p>

## 先逛一件作品

试试「页间」：点 **开始阅读**，封面上的黄色书签会伸长，倒计时只滚动变化的数字。暂停时书签收回；点 **结束并记录**，一枚印章落下，这次阅读进入历史记录。一张静物图、一种强调色和一套与操作对应的动作，就能给工具建立自己的风格。[打开页间](https://galanime.github.io/brand-site/folio/index.html)

「形录」把三种能力放进同一座七页展厅。首页选作品，内页看设计，再往下一层就能亲手试。

| 你想看什么 | 可以做什么 |
| --- | --- |
| [折面 · 品牌视觉](https://galanime.github.io/brand-site/inspect.html) | 从完整雕塑切到银色背面，放大到 3.5× 看拉丝。封面和三个材质取景共用一张原创概念图。 |
| [动势 · 交互动效](https://galanime.github.io/brand-site/motion-lab.html) | 选择「落印」，在纸片触底时暂停，拖动时间轴查看压扁和回弹的分界。 |
| [页间 · 完整产品](https://galanime.github.io/brand-site/folio/index.html) | 选择时长、开始、暂停、结束。刷新后还能在同一浏览器查看自己的阅读记录。 |

[![动势试验台真实操作录像，展示翻折、暂停、逐帧取景与落印](media/motion-bench.gif)](https://galanime.github.io/brand-site/motion-lab.html)

## 安装

查看展厅只需浏览器。要用它制作自己的站点，请先准备 Git 和 Codex，在终端执行：

```sh
mkdir -p "$HOME/.agents/skills"
git clone https://github.com/galanime/brand-site.git "$HOME/.agents/skills/brand-site"
```

在 Codex 提示词中输入 `$brand-site` 即可调用。如果技能列表尚未刷新，重启 Codex 后再查看。[Codex 技能文档](https://developers.openai.com/codex/skills/)

## 做你的第一个站

把目标访客、手上有什么素材、希望访客完成的动作告诉 Codex。这段可以直接改：

```text
$brand-site 给我的手工灯具做一个作品站，照片和名称都在 materials/。
让访客先按系列浏览，再点进一盏灯，放大看灯罩的材质。
首页可以生成一张原创场景图，单品页用我的实拍照片。
翻页要有翻纸质图录的手感。请在桌面和手机宽度下走完这条路线，
最后交付一个双击就能打开的网站。
```

### 一次多页项目如何分工

```mermaid
flowchart TD
    A["简报与现有素材"] --> B["定下页面路径、版式和图片位置"]
    B --> C["视觉：出图、选图，检查手机裁切"]
    B --> D["前端：实现页面、控件和动效"]
    C --> E["接入正式素材"]
    D --> E
    E --> F["实测桌面、触屏、键盘和减少动态效果"]
```

小项目可以由同一个代理完成。需要原创位图时使用环境提供的生图工具；已有照片和标志时可直接复用。主视觉的制作过程可以从《折面》的构图、光线与材质说明开始看。[实际生图提示词](media/fold-study-prompt.txt) · [完整技能指令](SKILL.md)

<details>
<summary><strong>本地运行、更新与验收范围</strong></summary>

- **离线运行**：将下载包完整解压，双击 `形录/index.html`。在源码中，入口是 `docs/index.html`。图片与脚本均已随附。
- **本地预览**：在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`，浏览器打开 `http://127.0.0.1:8000/`。
- **更新技能**：按上述方式安装后，运行 `git -C "$HOME/.agents/skills/brand-site" pull --ff-only`。
- **首版验收**：在离线 Chromium 的 1440px 桌面、375px 模拟触屏及开启减少动态效果的 375px 视口，各走过 11 步。覆盖首页轮播、三条展项路线、缩放、动效定格和阅读记录。

</details>

## 参与改进

页面或动效出现问题时，附上展项、视口宽度和复现动作；改进技能指令时，附上一条能体现差异的提示词。折带与书本静物为 AI 生成的概念图，演示动图来自运行中的展厅。

[提交 Issue](https://github.com/galanime/brand-site/issues) · [发起 Pull Request](https://github.com/galanime/brand-site/pulls) · [示例源码](docs/) · [MIT License](LICENSE)
