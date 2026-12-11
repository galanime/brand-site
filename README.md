# brand-site

**给 Codex 一份产品简报，把它做成可以亲手操作的品牌网站。**
从页面层级、原创素材到动效和移动端验收，`brand-site` 把这些设计决定写进同一套工作流程。适合产品展示站、作品集，以及需要完整交互的小工具。

[在线逛「形录」展厅](https://galanime.github.io/brand-site/) · [下载离线展厅](https://github.com/galanime/brand-site/releases/latest/download/form-index.zip) · [阅读技能指令](SKILL.md) · [MIT 许可证](LICENSE)

[![形录展厅首页，朱红色金属折带与拉丝铝构成主视觉](media/form-index.png)](https://galanime.github.io/brand-site/)

## 花一分钟逛完三个展项

「形录」是这个技能做出的七页示例站。任选一件作品，从展厅首页进入设计说明，再进入真正能操作的第三层。

| 展项 | 试一试 | 看什么 |
| --- | --- | --- |
| [折面 · 材质观察器](https://galanime.github.io/brand-site/inspect.html) | 点「银色拉丝」，把倍率推到 3.5×，再切回全景。 | 同一张原创概念图，远看有清晰轮廓，放大后能观察折边、漆面和金属纹理。 |
| [动势 · 动效试验台](https://galanime.github.io/brand-site/motion-lab.html) | 选「落印」，在色样触底时暂停，然后慢慢拖动时间轴。 | 纸片先下落，再短暂压扁，最后回弹。开启系统的减少动态效果后，可以手动比较各个姿态。 |
| [页间 · 阅读计时器](https://galanime.github.io/brand-site/folio/index.html) | 开始阅读，暂停一次，再点「结束并记录」。 | 翻页、书签伸缩和记录章各自对应一个状态。记录来自实际操作，并保存在当前浏览器。 |

![动势试验台的浏览器实录：翻折、暂停、拖动进度与落印](media/motion-bench.gif)

## 安装

浏览示例只需浏览器。要用技能制作自己的站点，在装有 Git 和 Codex 的机器上，从终端运行：

```sh
mkdir -p "$HOME/.agents/skills"
git clone https://github.com/galanime/brand-site.git "$HOME/.agents/skills/brand-site"
```

在 Codex 的技能列表中选择 `brand-site`，或在提示词中输入 `$brand-site`。如果新安装的技能还未出现，重启 Codex 后再打开技能列表。以后可用 `git -C "$HOME/.agents/skills/brand-site" pull --ff-only` 更新。[Codex 技能安装位置与调用方式](https://developers.openai.com/codex/skills/)

## 第一个项目

把下面这段里的「手工灯具」和素材目录换成自己的内容，直接发给 Codex：

```text
$brand-site 给我的手工灯具做一个作品站，照片和名称都在 materials/。
访客从首页选系列，再进入单品页查看灯罩材质。首页生成一张原创场景图，
单品页用我的实拍照片。切换作品时做出纸质图录翻页的感觉。
请在桌面和手机宽度下实际走完这条路线，最后交付能离线打开的网站。
```

**手上没有品牌 IP 也可以开始。** 「页间」用蓝色书封确定交互色，用黄色书签表达计时状态，一张静物图就够了。想换一个方向，可以先给出三样东西：谁会来、他们要完成什么、有哪些真实内容能上页面。

## 它怎样工作

| 阶段 | 做出的决定 | 交付物 |
| --- | --- | --- |
| 产品结构 | 哪些内容放首页，访客为什么要点进下一层，最后能完成什么操作。 | 用户路径、内容清单和可检查的完成标准。 |
| 视觉与素材 | 哪些照片沿用原作，哪些画面需要生成；桌面留白和手机裁切如何处理。 | 字体、配色、版式、素材文件。可查看《折面》的[实际生图提示词](media/fold-study-prompt.txt)。 |
| 实现与分工 | 小项目可以由一个代理完成。多页项目先约定图片位置、比例和文件名，视觉与前端再并行。 | 可操作的网站，以及按钮、导航、动效和空状态。 |
| 验收 | 打开最终交付件，逐层返回，检查键盘和触摸操作，回看动作中间帧，再测试减少动态效果。 | 实际测试过的路径、发现的问题和验证范围。 |

制作原创位图需要当前环境提供图像生成能力，也可以使用已有素材。随附的展厅使用本地 HTML、CSS、JavaScript 和图片，无需安装前端依赖。下载离线包后，完整解压并双击 `形录/index.html`。

## 复现与贡献

示例源码在 [docs/](docs/)。克隆仓库后，直接打开 `docs/index.html` 即可修改预览。若希望通过 HTTP 访问，也可在仓库根目录执行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

在浏览器打开 `http://127.0.0.1:8000/`。改视觉或动效时，请附上对应视口下的截图或短录像；改技能指令时，请给一个会受影响的提示词，并说明预期行为。欢迎提交 [Issue](https://github.com/galanime/brand-site/issues) 或 [Pull Request](https://github.com/galanime/brand-site/pulls)。

首版展厅已在离线 Chromium 的 1440px 桌面、375px 模拟触屏以及开启减少动态效果的 375px 视口分别走过 11 步，覆盖轮播、三条展项路线、图像缩放、动效定格和阅读记录。手机布局的验证来自浏览器模拟。

## 许可证与素材

项目采用 [MIT License](LICENSE)。展厅中的折带雕塑与蓝色书本静物为 AI 生成的概念图，README 的截图和动图来自实际运行的示例。
