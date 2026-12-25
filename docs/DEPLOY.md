# 应许之地 · 部署与维护

[返回使用说明](../README.md)

## Cloudflare Pages

根目录的 `wrangler.jsonc` 指定了 Pages 项目名和静态目录。仓库中只有 `public/` 的内容会部署到网站。无需 Node.js 构建步骤、数据库或应用密钥。

1. 在 [Cloudflare 控制台](https://dash.cloudflare.com/) 的 Workers & Pages 中创建 Pages 应用，选择导入现有 Git 仓库。
2. 选中 [WardenMA/theland](https://github.com/WardenMA/theland)，按下表设置。首次部署前请核对仓库和项目名。部署到其他账号时，请同时更新配置文件中的项目名。
3. 保存并部署。在项目首页核对生产地址、分支和提交记录。确认网站可访问后，更新仓库首页与 README 中的链接。
4. 后续推送到 `main` 会触发生产部署。改动较大时可先推送到预览分支检查。需要回退时可在 Pages 的部署列表中恢复已验证的版本，并在 Git 中同步撤销对应改动。

| 配置项 | 值 |
| --- | --- |
| Pages 项目 | `theland-atlas` |
| 生产分支 | `main` |
| 框架预设 | None |
| 根目录 | 仓库根目录，留空 |
| 构建命令 | `exit 0` |
| 构建输出目录 | `public` |

官方参考见 [Pages 接入 Git](https://developers.cloudflare.com/pages/get-started/git-integration/)、[静态 HTML 部署](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)和 [Pages 配置文件](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)。

## 本地预览

网络版需要通过 HTTP 打开，以便浏览器按需加载经文和图谱。在仓库根目录打开终端，电脑已安装 Python 3 时可执行以下命令。Windows 上如使用 `py` 启动 Python，请将 `python` 替换为 `py`。

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

访问 [本机预览](http://127.0.0.1:8000/)。按 Ctrl+C 停止预览。如需直接双击打开，请使用单文件离线版。

## 维护与离线导出

- `public/index.html` 包含页面、图标引用、网站基础信息、资料出处、软件许可、版本号与日期。
- `public/assets/atlas.css` 管理桌面、平板、手机样式。`atlas.js` 处理地图、时间轴、查找、人物对照与资料加载。首行为版本资源配置，导出时会读取该行。
- `public/assets/atlas-data.js` 包含地图事件、经文索引、地点与人物数据。`terrain.webp` 是主地形，`sinai-israel.webp` 在局部放大时加载。
- `public/assets/passages.json` 包含人物条目引用的经文。`book-graph.js` 负责直接绘制图谱，按需载入。请保留 D3 版权声明与许可。在更新人物经文时，同步检查 `atlas-data.js` 中的 `kinAvailable` 索引。
- `public/_headers` 要求浏览器在重用缓存前验证资源是否有更新。请将所有相关更改放在同一次提交中。
- 在 `public/index.html` 的 `releaseNo` 和 `releaseDate` 更新版本号与日期，然后在仓库根目录用 Python 3.9 或更高版本执行以下命令。无需安装第三方 Python 包。

```sh
python tools/export_offline.py
```

脚本默认在根目录生成或更新 `应许之地-离线版-v1.0.1.html`。导出新版时，请在命令末尾指定对应版本的 HTML 文件名，并同步更新脚本中的默认文件名。输出位于网站公开目录之外，可单独发送。离线查考不依赖网络，问卷和参考资料外链需联网。

## 发布前检查

- 预览全景与历史阶段。选择「出埃及与旷野」核对站次、讲稿摘要及经文对读。讲稿原文件未打包，站点不再依赖本地 PDF。
- 在手机竖屏、横屏和电脑上查找「尼希米」，切换版图。打开「大卫」与「扫罗」对照，再打开「希伯仑」地点志。在顶栏点「人物图谱」（窄屏为「图谱」），切换书卷和专题。从人物主页点「书卷图谱」，确认当前人物居中高亮。
- 从右上角「…」查看网站说明。纠错栏支持复制或导出文本，内容由读者自行转交。原人物图谱问卷仅作为人物勘误入口。上线前请确认问卷仍在收集、可接收反馈。更换问卷时需同步修改 `index.html` 的 `issueLink` 和 `assets/book-graph.js` 的 `FEEDBACK_URL`。
- 对照「资料与版权」核实经文节选、讲稿改编及地形资料的公开使用授权。按材料各自的许可保留署名和来源。
- 导出离线文件并断网打开，确认地图、图谱与经文均可用。网站未设置分享功能。
