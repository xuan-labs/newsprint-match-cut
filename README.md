# Newsprint Match Cut · 新闻关键词锁定

一套用 Remotion 和 SVG 制作的剪报动画。标题换版，关键词留在同一位置。所有图形、笔迹、栏目线、标题和分栏正文都由代码绘制。开源字体随 npm 安装，运行时无需下载媒体素材。

| 构图 | 画幅 | 时长 | 设计 |
| --- | --- | --- | --- |
| `HeadlineLock` | 1280 × 720，30 fps | 180 帧，6 秒 | 六种英文报刊版式，15 条示意标题 |
| `WorldModel` | 1080 × 1920，50 fps | 95 帧，1.90 秒 | 八条中文标题摘录，原创插图，左上角留给视频角标 |

两个构图都输出无声视频，方便剪辑时单独安排翻页声和旁白。

## 预览和渲染

使用 Node.js 22 或 24 与 npm。首次运行时 Remotion 可能下载 Chrome Headless Shell。

```sh
npm ci
npm run check
npm start
```

另开终端，在仓库根目录运行以下命令。

```sh
npm run render
npm run render:vertical
```

成片分别保存在 `out/headlines.mp4` 和 `out/world-model.mp4`。若要使用本机 Chrome，设置环境变量 `CHROME_BIN` 后可运行 `npm run render -- --browser-executable="$CHROME_BIN"`。

## 核心实现

- `src/editions.ts` 管理报头、纸色、字族、字号、基线和各条标题的左右锚点。英文排版使用 Playfair Display、Source Serif 4、Inter 和 UnifrakturMaguntia。报头是文字近似，标题与行情是动效示意文案，不宜作为新闻证据。
- `src/Match.tsx` 将字标、荧光笔和外围报刊分层。英文关键词中心在 x = 640。首版轻推，荧光笔从左向右擦入，第 45 帧后逐步缩短每一版的停留时间，最后淡出外围版面，留下关键词。
- `src/World.tsx` 使用思源宋体系的 Noto Serif SC 与 Noto Sans SC。换页帧为 0、16、30、41、51、60、68、75。每页有独立的配色和插图参数，四个字保持同一基线，末段轻推。
- `src/index.tsx` 注册两个构图。英文关键词可以用 `npm run render -- --props='{"keyword":"AI Tools"}'` 修改。修改词长时请同时检查左右半句的间距和语法。竖屏可直接调整 `issues` 和 SVG 中的关键词。

## 竖屏标题出处

使用原报道的标题或标题片段重新排版，图解和下栏的原理笔记为本项目另写。画面不代表原媒体版面或背书。

1. [人民网 · AI 观察](https://finance.people.com.cn/n1/2026/0618/c1004-40743171.html)
2. [界面新闻 · 具身智能](https://www.jiemian.com/article/15010897.html)
3. [36氪 · 清华系](https://www.36kr.com/p/3866544679785733)
4. [21世纪经济报道 · 机器人数据](https://www.stcn.com/article/detail/4058760.html)
5. [科创板日报 · 研发进展](https://www.thepaper.cn/newsDetail_forward_34349616)
6. [科技日报 · 物理现实](https://www.news.cn/tech/20261203/533e2baf70ce4cd6a9e5d0ed885dafe8/c.html)
7. [36氪 · 世界模型科普](https://www.36kr.com/p/4024102190813315)
8. [字节跳动 Seed · SeedWorld 世界模型发布](https://seed.bytedance.com/zh/blog/seedworld-%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83)
