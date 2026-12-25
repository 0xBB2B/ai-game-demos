# 0xBB Arcade · AI 游戏作品集

[打开游戏大厅](https://0xbb.me/ai-game-demos/)　·　[开发记录](https://0xbb.me/ai-game-demos/#journal)　·　[游戏清单](games.json)

我和 AI 一起做的游戏 Demo 都放在这里。点游戏封面看实机画面和第一局的操作提示，点播放键直接试玩。想把某款游戏发给朋友，可以打开档案，点右下角的链接图标。

[![0xBB Arcade 首页，首批收录暮钟花庭、潮汐防线、方块突围](docs/arcade.webp)](https://0xbb.me/ai-game-demos/)

## 第一批游戏

| 游戏档案 | 第一局做什么 | 试玩和源码 |
| --- | --- | --- |
| [暮钟花庭](https://0xbb.me/ai-game-demos/#game-dusk-bell-garden) | 停住时间，分两次瞄准，让两枚铜铃同时响起。 | [试玩](https://0xbb.me/dusk-bell-garden/) · [源码](https://github.com/0xBB2B/dusk-bell-garden) |
| [潮汐防线](https://0xbb.me/ai-game-demos/#game-tideline) | 让地面队员堵住栈桥，再从高台交叉射击。 | [试玩](https://0xbb.me/tideline/) · [源码](https://github.com/0xBB2B/tideline) |
| [方块突围](https://0xbb.me/ai-game-demos/#game-voxel-raid) | 独自或组队搜索松岭哨站，带着物资赶到撤离点。 | [试玩](https://0xbb.me/voxel-raid/) · [源码](https://github.com/0xBB2B/voxel-raid) |

每款游戏都在自己的项目中运行和更新。试玩会打开新标签页，存档由游戏自己管理。

## 收录下一款

1. 把封面和实机截图放进 [media/](media/)。推荐横向 16∶9 的 WebP 图。文件名用小写英文和数字，可用短横线或下划线分隔。
2. 在 [games.json](games.json) 的数组里复制一条记录，换成新游戏的资料。记录之间用英文逗号隔开，最后一条后面不加逗号。
3. 运行下面的检查，在本机打开 `_site/index.html` 预览，再从工作分支提交合并请求。合入 `main` 后，GitHub Actions 会自动检查并发布。

封面轮播、游戏库、分类、数量、开发记录和分享页都从这份清单生成。游戏按 `date` 从新到旧排列，同日按清单顺序展示。只更新游戏本身、试玩链接没变时，无需重新发布作品集。

| 填写项 | 写法 |
| --- | --- |
| `id` | 唯一的小写英文或数字标识，可用短横线。发出 `#game-标识` 分享链接后，请保持标识稳定。 |
| `title`、`english` | 中文名和英文名 |
| `date` | 项目建仓日期，格式为 `YYYY-MM-DD` |
| `genre`、`players` | 游戏类型、人数，例如「动作解谜」「单人」 |
| `play`、`source` | 可直接打开的 HTTPS 试玩网址和源码网址 |
| `cover`、`shot` | 封面、实机图的文件名，省略 `media/` 前缀 |
| `banner` | 选填。首页大图，主体放在右侧。省略这个字段时使用封面。 |
| `intro`、`tip`、`note` | 一两句话介绍玩法，写下首局操作，再记录一个设计取舍 |

## 本地检查

使用 Node.js 26，无需安装依赖。在仓库根目录运行以下命令。

```sh
node --check site/app.js
node --test tests/*.test.mjs
node scripts/build.mjs
```

[检查流程](.github/workflows/check.yml)会验证清单、图片路径和生成的页面，并在临时目录模拟收录新游戏。[发布流程](.github/workflows/pages.yml)只向 GitHub Pages 上传 `_site/`。首次发布使用作品集工作分支的创建事件，常规发布使用 `main`。

页面模板、样式和交互位于 [site/](site/)，构建代码位于 [scripts/](scripts/)。游戏封面和实机图取自各项目，相关素材说明以各游戏的仓库为准。
