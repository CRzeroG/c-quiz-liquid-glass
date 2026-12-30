# 刷题液态玻璃 · 桌面端源码（Electron · v1.6.4）

> **AI Generated 声明**：本目录源码、构建脚本与本文档由 AI 生成或 AI 辅助生成，并由项目维护者本地构建验证。

这个目录是 **v1.6.4 桌面版**（`刷题液态玻璃.exe`）的 Electron 包装层。界面与业务逻辑在仓库根目录的单文件网页版 [`../刷题液态玻璃-v1.6.4.html`](../刷题液态玻璃-v1.6.4.html) 中，本目录负责：

- 无边框窗口、右上角最小化/最大化/关闭三键、拖拽移动、F11 全屏；
- 沿用旧数据目录 `%APPDATA%\C语言刷题液态玻璃`（升级不丢数据）；
- **自动备份 IPC**：`backup:save` 用「临时文件 + rename」原子写入 `%APPDATA%\C语言刷题液态玻璃\backups\`，滚动保留（auto 最近 12 份、其他类型最近 30 份）；`backup:list` / `backup:read` / `backup:open` / `backup:dir` 供设置页恢复自动备份；
- 冒烟测试（`CQUIZ_SMOKE=1`）：验证页面加载、答题、数学公式、审核标记、纠错、严格导入校验、同 id 更新、完整备份与自动备份 IPC、版本号/关于卡片与更新提示 UI、拖拽导入（单文件/文件夹递归/多文件与备份跳过）、统计页按日期排序/范围筛选/旧版记录兼容/题库细分。
- **统计页按日期**：v1.6.4 的每日记录、按日期倒序/正序切换、近7天/近30天/全部范围、近14天趋势与按题库拆分逻辑在单文件网页版中实现；桌面壳同步升级版本号。
- **拖拽导入**：v1.6.3 支持把 `.json` 文件或整个题库文件夹直接拖进窗口自动导入，遮罩、文件夹遍历与批量汇总逻辑在单文件网页版中实现，桌面壳只需阻止默认文件导航并沿用既有 preload。
- **版本号与检查更新**：v1.6.2 的版本号、设置页「关于与更新」、GitHub 仓库外链与自动检查更新逻辑在单文件网页版中实现；外部链接由主进程 `setWindowOpenHandler` 用系统浏览器打开。

## 文件

| 文件 | 说明 |
|---|---|
| `main.js` | Electron 主进程：窗口、单实例锁、IPC、备份读写、冒烟测试（含 v1.6.4 统计页检查） |
| `preload.js` | 通过 `contextBridge` 暴露 `desktopAPI`（窗口控制 + 备份接口） |
| `package.json` | v1.6.4 依赖与脚本（`npm start` / `npm run build`） |
| `prepare.mjs` | 把根目录 `刷题液态玻璃-v1.6.4.html` 复制为 `index.html`（缺失时回退 v1.6.3/v1.6.2/v1.6.1/v1.6.0）；若缺少 `icon.ico` 且存在 `icon.ico.b64` 会自动还原 |
| `build.mjs` | 用 `@electron/packager` 打包 Windows x64 便携版（参数与 Release 成品一致） |
| `icon.ico` | 原创几何 Logo「折页方印」图标（二进制 Windows 图标） |
| `icon.ico.b64` | 图标的 Base64 备份（与 `icon.ico` 内容一致，可选使用） |

## 本地运行

需要 Node.js 20+ 与 npm：

```powershell
cd desktop
npm install
npm start
```

## 重新打包

```powershell
cd desktop
npm install
npm run build
# 产物：desktop\out\刷题液态玻璃-win32-x64\刷题液态玻璃.exe
```

若网络下载 Electron 失败，可先设置 `CQUIZ_ZIPDIR` 指向本机已缓存的 `electron-v33.4.11-win32-x64.zip` 所在目录；`CQUIZ_OUT` 可改输出目录。

## 冒烟测试

```powershell
$env:CQUIZ_SMOKE = '1'
# 直接运行 npm start 或打好的 exe；退出码 0 且 stdout 出现 SMOKE_OK 即通过
```

v1.6.4 实测输出（2026-12-30）：

```text
SMOKE_OK electron=true | desktopAPI=object | winctl=flex btns=3 | lightsHidden=true | brand=刷题/logo=4 | maxTitle=最大化 | qcount=335 | afterAnswer prog=1 wrong=0 | localStorage=true | sound=true | math=3/err=0 | appVer=1.6.4 | reviewInit=pill rev raw | reviewMarked=true | reportSaved=true | strictC=true | strictDup=true | updateMerge=true/banks=1/qs=2/prog=1->0 | backupShape=true | backupRestore=true | backupAPI=true/preImport=true/auto=true | verUI=true | about=true/updAvail=true/updLatest=true/verCmp=true | dropUI=true/dropSingle=true/dropQs=1/veilHidden=true | dropDir=true | dropMulti=true/dropDlg=true | statsDaily=true/desc=true/asc=true/range7=true/legacy=true/bankChips=3/norm=true | ver=1.6.4/33.4.11
```

## 安全说明

- `contextIsolation: true`、`nodeIntegration: false`、`sandbox: false`（为兼容 preload 文件读取能力而沿用旧配置），页面不能直接访问 Node；外链用系统浏览器打开、禁止页面跳转到非 `file:` 地址；
- 备份只会写入应用自己的 `%APPDATA%\C语言刷题液态玻璃\backups` 目录，文件名做白名单校验并拒绝路径分隔符；
- 本项目以 MIT 许可发布，详见仓库根目录 `LICENSE`。