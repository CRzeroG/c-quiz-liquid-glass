# 安装包与 Release 操作说明（v1.6.4）

> **AI Generated 声明**：本文档由 AI 生成或 AI 辅助整理，并经项目维护者核对。安装包名称、大小与 SHA-256 以实际打包产物为准；文中的 GitHub 页面按钮名称以 2026-12 网页界面为准，界面改版后按相同含义的按钮操作即可。

本文档对应仓库：<https://github.com/CRzeroG/c-quiz-liquid-glass>

## 一、当前发布状态（2026-12-30）

| 项目 | 状态 | 说明 |
|---|---|---|
| 应用版本 | **v1.6.4** | 统计页按日期排序、近7天/近30天/全部范围、按日汇总与按题库拆分、近14天趋势图、连续打卡与旧版每日记录兼容；沿用 v1.6.3 拖拽导入、v1.6.2 版本号/检查更新、v1.6.1 数据安全/审核标记/纠错/自动备份 |
| v1.6.4 桌面版安装包 | **已发布为 GitHub Release 附件（Latest）** | Release 附件名 `shuati-liquid-glass-v1.6.4-win-x64.zip`，119,456,610 字节（约 113.92 MiB） |
| GitHub Release | **v1.6.4 为 Latest**；历史：v1.6.3、v1.6.2、v1.6.1、v1.6.0、v1.3.2 | [v1.6.4 Release](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.6.4)（[latest 直达](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest)） |
| 仓库内网页版 | **v1.6.4** | `刷题液态玻璃-v1.6.4.html`，单文件离线可用；旧版网页见各版本标签 |
| 桌面端源码 | **已公开（v1.6.4）** | `desktop/`，含构建脚本与冒烟测试；详见 `desktop/README.md` |
| 许可证 | **MIT** | 根目录 `LICENSE` |

> 为什么安装包不直接放进仓库正文：GitHub 仓库单个普通文件上限 100 MB，v1.6.4 安装包压缩后约 113.92 MiB、解压后约 270 MiB，必须作为 **Release 附件**发布；不要尝试把 zip 或 exe 直接提交到 `main`。

## 二、用户下载与安装

1. 打开 **v1.6.4 Release**：<https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.6.4>（或打开 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest> 自动跳转到 v1.6.4）。
2. 确认页面标题为 **`v1.6.4 · 统计页按日期排序与按日统计`** 且带有 **Latest** 标记（不要点进历史版本）。
3. 展开 **Assets**，点击 **`shuati-liquid-glass-v1.6.4-win-x64.zip`** 下载（119,456,610 字节，约 113.92 MiB），或直接打开：<https://github.com/CRzeroG/c-quiz-liquid-glass/releases/download/v1.6.4/shuati-liquid-glass-v1.6.4-win-x64.zip>。
   > 维护者本地原始包名为 `刷题液态玻璃-v1.6.4-win-x64.zip`；GitHub 上传附件时会过滤中文文件名，Release 上的实际附件名为 `shuati-liquid-glass-v1.6.4-win-x64.zip`，两者是同一个包，SHA-256 一致。
4. 右键压缩包 → **全部解压缩**，解压到普通目录（如 `D:\Apps\`）。不要直接在压缩包预览窗口里双击 exe。
5. 解压后目录结构应为：
   ```text
   刷题液态玻璃-v1.6.4-win-x64\
   ├─ 刷题液态玻璃.exe
   ├─ 使用说明.txt
   ├─ 题库扩展\
   │  ├─ 题库格式说明.md
   │  ├─ 示例题库-高数.json
   │  ├─ 示例题库-高数-多题库.json
   │  └─ 不定积分.json
   ├─ locales\
   ├─ resources\
   └─ *.dll、*.pak、*.bin、LICENSE 等运行文件
   ```
6. 双击 **`刷题液态玻璃.exe`** 启动。桌面快捷方式可右键 exe → 发送到 → 桌面快捷方式。
7. **请保留整个文件夹**：`d3dcompiler_47.dll`、`ffmpeg.dll`、`icudtl.dat`、`resources.pak`、`locales\`、`resources\` 等都与 exe 配套；只把 exe 单独复制到别处会打不开或闪退。
8. Windows 10/11 首次运行可能出现 SmartScreen 蓝色提示（应用未购买代码签名证书）：点 **更多信息 → 仍要运行**。如果按第 3 节做过 SHA-256 校验且一致，可放心运行；校验不一致时不要运行。
9. 首次启动会自动沿用旧版数据目录 `%APPDATA%\C语言刷题液态玻璃`，历史科目、题库、刷题进度、错题本与设置自动继承；v1.6.4 的记录结构向后兼容，旧版每日题数记录会归为「旧版记录」。

## 三、校验下载的安装包（SHA-256）

| 文件 | 大小（字节） | SHA-256 |
|---|---:|---|
| `shuati-liquid-glass-v1.6.4-win-x64.zip`（Release 附件名） | 119,456,610 | `33d7ed139f3b09e183042baae738574efbc9b904a50920c828aa4e454cec758a` |
| `刷题液态玻璃-v1.6.4-win-x64\刷题液态玻璃.exe` | 188,866,048 | `cb14b8b170a1619c06af78aa6827e9bf3bad248cda91827eece9c41ec8b4dfce` |
| `刷题液态玻璃-v1.6.4.html`（网页版单文件） | 2,452,326 | `936e0e673d183393b9a384aa931331d15ee6f5d8d586f07f8930db30e719ee09` |

Windows PowerShell 校验命令（把路径改成你的下载位置）：

```powershell
Get-FileHash -Algorithm SHA256 "C:\Users\你的用户名\Downloads\shuati-liquid-glass-v1.6.4-win-x64.zip"
```

解压后可再校验 exe：

```powershell
Get-FileHash -Algorithm SHA256 "D:\Apps\刷题液态玻璃-v1.6.4-win-x64\刷题液态玻璃.exe"
```

两个哈希值与本表完全一致（不区分大小写）即说明文件完整、未被篡改。

## 四、升级、卸载与备份

- **升级到新版本**：下载新版 zip，解压到新的独立文件夹运行；确认新版正常后再删除旧程序文件夹。不要直接解压覆盖正在运行的旧版文件夹，保留旧版可随时回退。用户数据在 `%APPDATA%\C语言刷题液态玻璃`，不随程序文件夹删除。
- **卸载程序**：关闭应用后删除 `刷题液态玻璃-v1.6.4-win-x64` 整个程序文件夹即可（绿色便携版，无注册表卸载项）。
- **备份的三种方式**：
  1. 自动备份（桌面版）：`%APPDATA%\C语言刷题液态玻璃\backups\`，启动、答题后节流、导入/删除/清空/恢复前自动写入；设置 → 数据 →「恢复自动备份」可选择历史快照回滚。
  2. 手动完整备份：设置 → 数据 →「导出完整备份」，输出 `cquiz-backup-v3` JSON，含进度、自建科目/题库、审核标记与纠错记录；换机时在新机「导入备份」。
  3. 纠错记录导出：设置 → 数据 →「导出纠错记录」，输出 `cquiz-corrections-v1` JSON，便于发回维护者修题。
- **彻底清除数据**：先确认不再需要进度；可在应用内「导出完整备份」备份，再删除 `%APPDATA%\C语言刷题液态玻璃` 文件夹。
- **换机迁移**：带上程序文件夹 + 应用内导出的完整备份 JSON；在新机启动后「设置 → 数据 → 导入备份」。

## 五、v1.6.4 主要变更（Release 说明摘要）

- **统计页「按日期统计」**：每答一题自动记到当天并归入所属科目/题库；默认按日期最新在前，点右上按钮可切换「日期 ↑ 最早在前」。
- **日期范围与汇总**：支持近 7 天 / 近 30 天 / 全部；顶部汇总所选范围的有作答天数、累计题数、正确率与旧版记录数。
- **每日明细与题库拆分**：每天一行显示作答、答对、答错、正确率，并列出当天做过的「科目 · 题库」及题数；跨科目统一按日期展示。
- **趋势图与打卡**：新增近 14 天柱状图（蓝=答对、红=答错、灰=旧版记录）、今日正确率与连续打卡天数。
- **兼容与数据一致**：旧版数值型 `daily` 存档归为「旧版记录」并保留题数、正确率显示 `—`；完整备份/恢复、清空题库、删除题库/科目同步处理对应日期统计；数据目录、本地进度与自动备份继续沿用。

## 六、v1.6.3 主要变更（历史）

- **拖拽导入 `.json` 文件 / 文件夹**：把单个或多个 JSON 题库文件或整个文件夹直接拖进软件窗口自动导入，带「松开即可导入题库」遮罩与递归读取。
- **自动识别与汇总**：新科目新增、同名/同 id 科目更新合并；批量完成后弹窗汇总新增/更新/跳过原因；单有效文件导入后自动切换科目。
- **兼容沿用**：本地进度、题库、设置、自动备份与旧数据目录全部沿用；网页版与桌面版同步更新至 v1.6.3。

## 七、v1.6.2 主要变更（历史）

- **侧栏版本号标识**：侧栏底部新增 `v1.6.2` 胶囊和 `GitHub ↗` 链接；点击版本号跳到 设置 → 关于与更新，点击 GitHub 用系统浏览器打开仓库。
- **设置页「关于与更新」卡片**：显示当前版本号、更新状态、`检查更新` 按钮与 `打开 GitHub 仓库 ↗` 按钮。
- **自动/手动检查更新**：启动约 2 秒后静默请求 GitHub 最新 Release 并比较版本号；支持手动检查与 8 秒超时/离线/限流容错；只提示并跳转 Release 页面，不静默下载安装。
- **网页版与桌面版同步**：同步更新到 v1.6.2，旧数据目录与进度沿用。

## 八、v1.6.1 主要变更（历史）

- 严格导入校验：错误精确到 JSON 路径（`banks[0].questions[12].c：…`），校验失败不改动现有数据；重复题号/题库 id、章节越界、题型/选项/答案非法、JSON 语法错误均有明确提示。
- 同 id 更新合并修复：同一题库 id 再次导入正确视为更新并显示新增/修改/删除/未变题数；被修改/删除题目自动清旧进度与错题，未变化题目进度保留。
- 完整备份与自动备份：`cquiz-backup-v3` 包含进度、自建科题库、审核与纠错；桌面版自动备份采用临时文件 + rename 原子写入，滚动保留；导入备份失败自动回滚。
- 答案审核状态：题目显示「AI 整理 · 未人工核对 / 未审核 / 已人工核对」；答题页可手动标记人工核对；可提交「题目纠错」并导出记录。
- 工程化：网页版同步到 v1.6.1；公开桌面端 Electron 源码与构建脚本；补充 MIT `LICENSE` 与 `发布前测试清单.md`。

## 九、v1.6.4 Release 发布记录（2026-12-30，已完成）

> 当前 GitHub 连接器只能写入文本文件，不能上传约 114 MB 的二进制 Release 附件；本次安装包是在**本机已打开的 Edge 桌面窗口**里通过 GitHub 网页上传并发布的。以下为实际流程记录，供以后发布新版本参考。

1. **确认发布包**：本机路径 `D:\AI\DoubaoDownload\new-chat-1\刷题液态玻璃-v1.6.4-win-x64.zip`；压缩包顶层目录为 `刷题液态玻璃-v1.6.4-win-x64\`，内层直接是 `刷题液态玻璃.exe` 等文件，无 `debug.log`。
2. 在已打开的 Edge 窗口进入 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/new>。
3. **Choose a tag**：输入 `v1.6.4`，选择 **`Create new tag: v1.6.4 on publish`**；**Target** 保持 `main`（标签随发布创建）。
4. **Release title**：`v1.6.4 · 统计页按日期排序与按日统计`。
5. **Describe this release**：填入发布说明（含 `AI Generated` 声明、下载文件名/大小/SHA-256、v1.6.4 更新内容、安装说明与文档引用）。
6. 页面底部 **Attach binaries by dropping them here or selecting them** → 选择本机 `刷题液态玻璃-v1.6.4-win-x64.zip` → 等待上传完成、附件出现（约 113.92 MiB，上传耗时约十余分钟，期间不要关闭页面）。
7. **文件名修正（GitHub 会过滤中文）**：上传后附件名可能被截成 `-v1.6.4-win-x64.zip`；在附件列表 **Change this file's name** 改为 `shuati-liquid-glass-v1.6.4-win-x64.zip`，并同步修改发布说明中的下载文件名。
8. 确认 **Release label** 选中 **`Latest`**（不选 `Pre-release`），点击绿色 **`Publish release`**。
9. **发布后验收**：
   - <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest> 指向 `v1.6.4` 且带 **Latest** 标记；
   - Assets 中有 `shuati-liquid-glass-v1.6.4-win-x64.zip`（约 114 MB），摘要为 `sha256:33d7ed139f3b09e183042baae738574efbc9b904a50920c828aa4e454cec758a`，与本地 zip 一致；
   - GitHub 连接器 `get_latest_release` 返回 `tag_name: v1.6.4`、`draft: false`、`prerelease: false`，附件名与大小正确；
   - 仓库 README、本文档、`使用说明.txt`、`发布前测试清单.md` 与 `desktop/` 源码均已同步。

## 十、常见问题

- **下载后双击 exe 提示缺少 dll / 没有反应**：只复制了 exe；请重新完整解压 zip，保持 exe 与同目录 dll、resources、locales 在一起。
- **导入 JSON 报错怎么办**：按提示中的 `banks[i].questions[j].字段` 定位；常见原因是章节下标 `c` 超出 `chapters` 数量、题号 `i` 重复、单选答案字母超出选项数量、JSON 尾逗号或反斜杠未双写。
- **为什么同 id 更新后有些题进度没了**：这些题的题干/选项/答案/解析被修改或被删除，为避免旧答案计入新题，系统会自动清理对应进度与错题；未变化题的进度保留，弹窗会显示修改/删除题数。
- **自动备份在哪里**：桌面版 `%APPDATA%\C语言刷题液态玻璃\backups\`；`auto-*` 为答题/启动自动备份，`before-import-*`、`before-delete-*`、`before-reset-*`、`before-restore-*` 为操作前备份。网页版没有本地文件自动备份，请手动「导出完整备份」。
- **为什么答案标签显示「AI 整理 · 未人工核对」**：内置 C 语言题库答案由 AI 依据题干整理，未逐题人工审核；可在答题页点「标为已人工核对」记录你的核对结果（仅本机保存），或点「题目纠错」反馈问题。
- **检查更新失败怎么办**：确认电脑已联网；GitHub API 可能限流或暂时不可达，稍后重试即可，也可直接点「打开 GitHub 仓库」或访问 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest> 手动下载。软件只提示新版本，不会自动下载安装。
- **Release 页面仍是旧版 / 看不到 v1.6.4**：先强制刷新（Ctrl+F5）或直接打开 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.6.4>。
- **下载的附件名和本地 zip 名不一样**：GitHub 会过滤中文文件名，Release 附件实际名为 `shuati-liquid-glass-v1.6.4-win-x64.zip`，与本地 `刷题液态玻璃-v1.6.4-win-x64.zip` 是同一个包，可用 SHA-256 核对。
- **源码怎么重新打包**：见 `desktop/README.md`（`cd desktop && npm install && npm run build`）；打包前 `prepare.mjs` 会从仓库根目录复制 v1.6.4 网页版并还原图标。
- **许可证**：MIT，见根目录 `LICENSE`。