# 刷题 · 桌面端源码（Electron · v1.7.0）

> **AI Generated 声明**：本目录源码、构建脚本与本文档由 AI 生成或 AI 辅助生成，并由项目维护者本地构建验证。

本目录是 **v1.7.0 桌面版**（`刷题.exe`）的 Electron 包装层。界面与业务逻辑在仓库根目录的单文件网页版 [`../刷题-v1.7.0.html`](../刷题-v1.7.0.html) 中，本目录负责：

- 无边框窗口（`frame: false`）、右上角最小化/最大化/关闭三键、顶部拖拽区、双击最大化、F11 全屏；
- 内部数据目录沿用 `%APPDATA%\C语言刷题液态玻璃`（仅为兼容历史数据目录，不在界面显示旧名称），历史进度、题库、按日期统计与设置自动继承；
- **自动备份 IPC**：`backup:save` 原子写入 `%APPDATA%\C语言刷题液态玻璃\backups\`，滚动保留；`backup:list` / `backup:read` / `backup:open` / `backup:dir` 供设置页恢复；
- 阻止页面跳转到非 `file:` 地址，外部链接交给系统默认浏览器打开；
- 冒烟测试（`CQUIZ_SMOKE=1`）：覆盖窗口三键、品牌与 Logo、答题与本地存档、公式排版、审核标记与纠错、严格导入校验、同 id 合并、完整备份与自动备份 IPC、版本号/检查更新 UI、拖拽导入、统计页按日期排序与筛选，以及 v1.7.0 新增的名称无旧称（`cleanBrand=true`）和扁平无模糊（`flatUI=true`）检查。

## 文件

| 文件 | 说明 |
|---|---|
| `main.js` | Electron 主进程：窗口、单实例锁、IPC、备份读写、冒烟测试 |
| `preload.js` | 通过 `contextBridge` 暴露 `desktopAPI`（窗口控制 + 备份接口） |
| `package.json` | v1.7.0 依赖与脚本（`name: "shuati"`, `productName: "刷题"`） |
| `prepare.mjs` | 优先把根目录 `刷题-v1.7.0.html` 复制为 `index.html`；若缺少 `icon.ico` 且存在 `icon.ico.b64` 会自动还原 |
| `build.mjs` | 用 `@electron/packager` 打包 Windows x64 便携版，输出 `刷题-win32-x64\` 内含 `刷题.exe`，产品名为「刷题」 |
| `icon.ico` | 扁平蓝底白色菱形环 Windows 图标 |
| `icon.ico.b64` | 图标的 Base64 备份（若更新图标可用仓库中的 `icon.ico` 或运行网页上传） |

## 本地运行

需要 Node.js 20+ 与 npm：

```powershell
cd desktop
npm install
npm run prepare
npm start
```

## 重新打包

```powershell
cd desktop
npm install
npm run build
# 产物：desktop\out\刷题-win32-x64\刷题.exe
```

若网络下载 Electron 失败，可设置 `CQUIZ_ZIPDIR` 指向本机已缓存的 `electron-v33.4.11-win32-x64.zip` 所在目录；`CQUIZ_OUT` 可改输出目录，`CQUIZ_HTML` 可指定其他单文件网页版路径。

## 冒烟测试

```powershell
$env:CQUIZ_SMOKE = '1'
# 打包后执行：.\out\刷题-win32-x64\刷题.exe
# 退出码 0 且 stdout 出现 SMOKE_OK 即通过
```

> 注意：冒烟测试使用 `%TEMP%\shuati-smoke-profile` 作为隔离配置目录，不会读写你的真实进度；若重复手工运行，建议先删除该临时目录。冒烟结束截取的预览图位于 `%TEMP%\shuati-shot.png`。

v1.7.0 实测输出（2026-12-30）：

```text
SMOKE_OK electron=true | desktopAPI=object | winctl=flex btns=3 | lightsHidden=true | brand=刷题/logo=4 | maxTitle=最大化 | qcount=335 | afterAnswer prog=1 wrong=1 | localStorage=true | sound=true | math=4/err=0 | appVer=1.7.0 | reviewInit=pill rev raw | reviewMarked=true | reportSaved=true | strictC=true | strictDup=true | updateMerge=true/banks=1/qs=2/prog=1->0 | backupShape=true | backupRestore=true | backupAPI=true/preImport=true/auto=true | verUI=true | about=true/updAvail=true/updLatest=true/verCmp=true | dropUI=true/dropSingle=true/dropQs=1/veilHidden=true | dropDir=true | dropMulti=true/dropDlg=true | statsDaily=true/desc=true/asc=true/range7=true/legacy=true/bankChips=3/norm=true | cleanBrand=true/flatUI=true | ver=1.7.0/33.4.11
```

## 安全说明

- `contextIsolation: true`、`nodeIntegration: false`（`sandbox: false` 为兼容 preload 文件读取能力而沿用）；
- 备份只写入应用自身的数据目录 `backups` 子文件夹，文件名做白名单校验并拒绝路径分隔符；
- 本项目以 MIT 许可发布，详见仓库根目录 `LICENSE`。
