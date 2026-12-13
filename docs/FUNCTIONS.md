# 功能与实现路径

这份清单按「做什么 → 靠哪个文件」写，方便判断哪里该改、哪里不该动。

## 一、工具（15 个，注册在 index.js 的 registerTools）

### 取数与阅读

| 工具 | 做什么 | 实现 |
| --- | --- | --- |
| `hw_page` | 直接读网页正文，不启浏览器；可带 cookies.json 里的 cookie | `tools.mjs` readPage：undici fetch + 重定向 + 去标签 + SSRF 白名单 |
| `hw_batch` | 批量读最多 8 个页面，并发 3 | `tools.mjs` readPages |
| `hw_grab` | 先走登录态浏览器，不够再退回普通抓取 | `index.js` + `browser.mjs` browse / `tools.mjs` readPage |
| `hw_browse` | 在插件自带浏览器里打开页面，可滚动、抓条目 | `browser.mjs`：CDP 连本地 Edge/Chromium，读 DOM 转文本 |
| `hw_wiki` | 维基百科纯文本摘要，可指定语言 | `tools.mjs` wikiExtract（api.php + extract） |
| `hw_search` | bing / 知乎 / B 站站内搜索 | `browser.mjs` searchSite |
| `hw_login` | 打开可见窗口让用户登录一次，状态留在插件浏览器配置里 | `browser.mjs` openLogin / waitForLogin |
| `hw_browser_state` | 查浏览器是否在跑、配置目录、各站登录态 | `browser.mjs` browserStatus / probeLogins |

### B 站与语料

| 工具 | 做什么 | 实现 |
| --- | --- | --- |
| `hw_bili` | 简介 / CC 字幕 / 评论 / 专栏 / 动态 | `bili.mjs`：借浏览器 tab 拿 cookie 与 WBI 密钥，Node 侧签名调 api.bilibili.com |
| `hw_bilibili` | 按 BV 号取本地字幕库里的 CC 文本 | `knowledge.mjs` 语料检索 |
| `hw_corpus` | 在本地字幕语料里搜片段，返回 BV 号与时间码 | `knowledge.mjs` search（二元组索引） |

### 方法论侧

| 工具 | 做什么 | 实现 |
| --- | --- | --- |
| `hw_term` | 查术语沿革；词表没有就按 21 册查证 | `data.mjs` readTerms / lookupTerms（terms.json） |
| `hw_audit` | 查研究走到哪一步、账本字段是否合法、结论有无定位符 | `audit.mjs` auditResearch |
| `hw_graph` | 研究图：前提相同不分叉、跨线只研究一次、相遇开收敛节点 | `graph.mjs`（graph.json，不主动建文件） |

### 媒体（新增）

| 工具 | 做什么 | 实现 |
| --- | --- | --- |
| `hw_media` | probe 查 ffmpeg；audio 提音轨；subs 抽内嵌字幕成 srt；remux 无损转封装 | `media.mjs`：探测 HW_FFMPEG / bin 目录 / PATH / 常见安装位，产物落 `~/.dsh/humanities-workbench/media` |

## 二、面板（client.js 渲染，7 个页签）

`overview / facts / tensions / rules / redlines / refs / terms`，来自配置集里的 `tabs`。
数据链：`configs.mjs` 读配置集 → `data.mjs` buildData 组装 → `/humanities-workbench/data.json` → 前端渲染。
前端源文件是 `client.template.js`，用 `_build/build_client.py` 注入离线快照生成 `client.js`；改样式请改模板再构建。

图标 `icon.svg` 是参照位图矢量化出来的：像素聚类定 5 层配色，边界追踪加 Douglas-Peucker 简化成闭合路径，鱼眼留作镂空、不画瞳孔。要改形状请改路径，不要重画。

## 三、给模型看的东西

`prompt.mjs` 生成一段方法摘要作为运行时上下文：配置名、框架、红线、推演纪律、边界、执行要求、语料命中提示，以及本机是否有 ffmpeg。开关关掉时整段不注入。

## 四、网络与代理

`net.mjs` 决定出站怎么走，按这个顺序找代理：

1. `~/.dsh/humanities-workbench/proxy.txt`（面板 `⋯` → 代理设置里直接改，写一行 `http://host:port`，也可一键清除回落自动探测）
2. 环境变量 `HTTPS_PROXY` / `HTTP_PROXY` / `ALL_PROXY`
3. 系统代理设置（Windows 读注册表 `Internet Settings` 的 ProxyEnable/ProxyServer，macOS 读 `scutil --proxy`，Linux 读 gsettings）
4. 本机常见代理端口探测（127.0.0.1 的 7890 / 7897 / 10809 / 10808 / 8080 / 1080 / 20171，220ms 并发探测）

都没有就直连，行为与之前完全相同。

有代理时用 profile 自带 undici 的 ProxyAgent；`browser.mjs` 同时给浏览器加 `--proxy-server`，保证两条路一致。
SOCKS 代理 Node 侧不支持，会在报告里明确写出「请填 HTTP 端口」。

面板数据里的 `proxy` 字段与 `hw_browser_state` 都会报告当前代理、来源与是否生效；面板通过 `POST /humanities-workbench/proxy` 写入或清除。

## 五、已知短板

- 手机端按 375 / 414 两档实测无横向溢出，触控目标不小于 24px；宽表在触屏上改为纵向堆叠。
- SOCKS 代理不被 Node 侧支持，遇到 `socks://` 会明确报不支持，请填 HTTP 端口。
- hw_bilibili 依赖本地语料，没有语料时没有内容可查，需先导入。
- 面板离线快照用的是中性配置（规则 10 条），个人配置在运行时由 configs 决定。
