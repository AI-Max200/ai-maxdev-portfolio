# Max 个人网站

解压后打开 `dist/index.html` 即可浏览。五个导航入口是首页、关于我、文章、项目、联系我。文章详情归入文章栏目。

## 更新内容

修改 `content/` 下的 UTF-8 JSON 文件，随后在项目根目录运行 `node build.mjs`。使用 Node.js 20 或更新版本，无需安装第三方依赖。运行 `node check.mjs` 检查生成的链接和资源。发布时只上传 `dist/` 内文件。

| 文件 | 用途 |
| --- | --- |
| profile.json | 姓名、定位、首页理念、个人介绍、工作简历和个人成长 |
| articles.json | 文章按数组顺序展示，首页取前三篇。将示例换成自己的内容后删除 sample 字段。slug 需要唯一，使用小写字母、数字和连字符。可加 date 日期字段。 |
| projects.json | 第一项作为首页精选。details 为小标题和正文组成的数组。url 填 HTTPS 仓库地址。 |
| contact.json | email、phone、wechat、github 仅填写愿意公开的内容，留空就隐藏。 |

在 profile.json 的 resume 数组里添加工作经历。每条记录包含 period（时间段）、title（公司及岗位）、text（职责和项目成果）。growth 使用相同结构，时间段可省略。当前成长内容为根据 AI MaxDev 制作过程整理的草稿。

## 模块

- src/pages/ 由五个独立模块生成页面。首页按内容顺序列出最多三篇文章和三个项目。
- src/ui.mjs 负责共享布局、文字导航和文本转义。
- public/ 包含样式和文章筛选脚本。
- build.mjs 读取数据并输出静态页面。修改生成文件会在下次构建时被覆盖。
- 如果需要本地服务，可运行 `python -m http.server 8175 --bind 127.0.0.1 --directory dist`。


## 导航交互

五个页面共用 public/navigation.css 和 public/navigation.js。动画使用本地 public/vendor/gsap.min.js，许可见 [GSAP 官方说明](https://gsap.com/standard-license/)。导航保留原生链接，脚本不可用或系统要求减少动态效果时，当前栏目使用静态下划线。磁吸仅对支持悬停的精细指针启用。
首页理念轮播由 public/principles.js 控制，点击文字可暂停或恢复。线上站点为 https://ai-max200.github.io/ai-maxdev-portfolio/ ，独立的发布仓库只存放 dist 中的网站成品。
