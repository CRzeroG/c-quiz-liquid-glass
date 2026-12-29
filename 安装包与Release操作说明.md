# 安装包与 Release 操作说明（v1.6.0）

> **AI Generated 声明**：本文档由 AI 生成或 AI 辅助整理，并经项目维护者核对。安装包名称、大小与 SHA-256 以实际打包产物为准；文中的 GitHub 页面按钮名称以 2026-12 网页界面为准，界面改版后按相同含义的按钮操作即可。

本文档对应仓库：<https://github.com/CRzeroG/c-quiz-liquid-glass>

## 一、当前发布状态（2026-12-29）

| 项目 | 状态 | 说明 |
|---|---|---|
| 应用版本 | **v1.6.0** | 新品牌「刷题」、折页方印 Logo、科目 → 多题库、软件内自由新建/编辑 |
| v1.6.0 桌面版安装包 | **已发布为 GitHub Release 附件（Latest）** | Release 附件名 `shuati-liquid-glass-v1.6.0-win-x64.zip`，115,939,442 字节（约 110.6 MiB） |
| GitHub Release | **v1.6.0 为 Latest**；v1.3.2 仅为历史包 | [v1.6.0 Release](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.6.0)（[latest 直达](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest)）· [v1.3.2 Release](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.3.2) 仅供旧版存档 |
| 仓库内网页版 | **v1.3.2** 历史版 | `C语言刷题液态玻璃.html`，单文件离线可用 |
| 仓库文档 / 示例题库 / Logo | 已更新到 v1.6.0 | 见仓库根目录与 `assets/logo.svg` |

> 为什么安装包不直接放进仓库正文：GitHub 仓库单个普通文件上限 100 MB，v1.6.0 安装包压缩后约 110.6 MiB、解压后约 270 MiB，必须作为 **Release 附件**发布；不要尝试把 zip 或 exe 直接提交到 `main`。

## 二、用户下载与安装

1. 打开 **v1.6.0 Release**：<https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.6.0>（或打开 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest> 自动跳转到 v1.6.0）。
2. 确认页面标题为 **`v1.6.0 · 刷题品牌 + 科目多题库 + 软件内编辑`** 且带有 **Latest** 标记（不要点进 v1.3.2）。
3. 展开 **Assets**，点击 **`shuati-liquid-glass-v1.6.0-win-x64.zip`** 下载（115,939,442 字节，约 110.6 MiB），或直接打开：<https://github.com/CRzeroG/c-quiz-liquid-glass/releases/download/v1.6.0/shuati-liquid-glass-v1.6.0-win-x64.zip>。
   > 维护者本地原始包名为 `刷题液态玻璃-v1.6.0-win-x64.zip`；GitHub 上传附件时会过滤中文文件名，Release 上的实际附件名为 `shuati-liquid-glass-v1.6.0-win-x64.zip`，两者是同一个包，SHA-256 一致。
4. 右键压缩包 → **全部解压缩**，解压到普通目录（如 `D:\Apps\`）。不要直接在压缩包预览窗口里双击 exe。
5. 解压后目录结构应为：
   ```text
   刷题液态玻璃-v1.6.0-win-x64\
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
8. Windows 10/11 首次运行可能出现 SmartScreen 蓝色提示（应用未购买代码签名证书）：点 **更多信息 → 仍要运行**。如果做过第 3 节的 SHA-256 校验且一致，可放心运行；校验不一致时不要运行。
9. 首次启动会自动沿用旧版数据目录 `%APPDATA%\C语言刷题液态玻璃`，历史科目、题库、刷题进度、错题本与设置自动继承；新版和旧版可以放在不同文件夹共存，互不覆盖。

## 三、校验下载的安装包（SHA-256）

`v1.6.0` 当前发布包校验值（由维护者本地生成；若之后重新打包并覆盖同名 zip，需要同步更新此表与 Release 说明）：

| 文件 | 大小（字节） | SHA-256 |
|---|---:|---|
| `shuati-liquid-glass-v1.6.0-win-x64.zip`（Release 附件名） | 115,939,442 | `5898817ae8c43499b7e2605cca47a453e3797a73a0571a4d7483bf586f4d2276` |
| `刷题液态玻璃-v1.6.0-win-x64\刷题液态玻璃.exe` | 188,866,048 | `A4F1CCE936C34D29B878047CFBF37883E3B34042A515DB46D1EC0A166800BB60` |

Windows PowerShell 校验命令（把路径改成你的下载位置）：

```powershell
Get-FileHash -Algorithm SHA256 "C:\Users\你的用户名\Downloads\shuati-liquid-glass-v1.6.0-win-x64.zip"
```

解压后可再校验 exe：

```powershell
Get-FileHash -Algorithm SHA256 "D:\Apps\刷题液态玻璃-v1.6.0-win-x64\刷题液态玻璃.exe"
```

两个哈希值与本表完全一致（不区分大小写）即说明文件完整、未被篡改。

## 四、升级、卸载与备份

- **升级到新版本**：下载新版 zip，解压到新的独立文件夹运行；确认新版正常后再删除旧程序文件夹。不要直接解压覆盖正在运行的旧版文件夹，保留旧版可随时回退。用户数据在 `%APPDATA%\C语言刷题液态玻璃`，不随程序文件夹删除。
- **卸载程序**：关闭应用后删除 `刷题液态玻璃-v1.6.0-win-x64` 整个程序文件夹即可（绿色便携版，无注册表卸载项）。
- **彻底清除数据**：先确认不再需要进度；可在应用内「设置 → 数据 → 导出进度」备份，再删除 `%APPDATA%\C语言刷题液态玻璃` 文件夹。
- **换机迁移**：带上 `刷题液态玻璃-v1.6.0-win-x64` 程序文件夹 + 应用内导出的进度 JSON；在新机启动后「设置 → 数据 → 导入进度」。

## 五、v1.6.0 Release 发布记录（2026-12-29，已完成）

> 当前 GitHub 连接器只能写入文本文件，不能上传 115.9 MB 的二进制 Release 附件；本次安装包是在**本机已打开的 Edge 桌面窗口**里通过 GitHub 网页上传并发布的。以下为实际流程记录，供以后发布新版本参考。

1. **确认发布包**：本机路径 `D:\AI\DoubaoDownload\new-chat-1\刷题液态玻璃-v1.6.0-win-x64.zip`；压缩包顶层目录为 `刷题液态玻璃-v1.6.0-win-x64\`，内层直接是 `刷题液态玻璃.exe` 等文件，共 78 个条目，无 `debug.log`。
2. 本机浏览器打开 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/new>。
3. **Choose a tag**：输入 `v1.6.0`，下拉里点 **`Create new tag: v1.6.0 on publish`**；**Target** 保持 `main`（标签随发布创建）。
4. **Release title** 填：`v1.6.0 · 刷题品牌 + 科目多题库 + 软件内编辑`。
5. **Describe this release** 填入发布说明（含 `AI Generated` 声明、下载文件名与大小、SHA-256、更新内容、安装说明及文档引用）。
6. 页面底部 **Attach binaries by dropping them here or selecting them** → 点 `selecting them` → 选择本机 `刷题液态玻璃-v1.6.0-win-x64.zip` → 等待进度条走完、附件列表出现文件（约 110.57 MB；上传耗时约十余分钟，期间不要关闭页面）。
7. **文件名修正（实际遇到）**：GitHub 上传时会过滤中文文件名，原附件名被截成 `-v1.6.0-win-x64.zip`。在附件列表的 **Change this file's name** 输入框中改为 `shuati-liquid-glass-v1.6.0-win-x64.zip`，并同步更新发布说明里的下载文件名。
8. 确认 **Release label** 选中 **`Latest`**（未选 `Pre-release`）；点击绿色 **`Publish release`**。
9. **发布结果（已验收）**：
   - <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/latest> 指向 `v1.6.0`，页面带 **Latest** 标记；发布说明、标签 `v1.6.0`、提交 `77ed944` 正确；
   - Assets 中有 `shuati-liquid-glass-v1.6.0-win-x64.zip`（111 MB），页面显示的 GitHub 摘要为 `sha256:5898817ae8c43499b7e2605cca47a453e3797a73a0571a4d7483bf586f4d2276`，与本地 zip 一致；
   - GitHub 连接器 `get_latest_release` 返回 `tag_name: v1.6.0`、`name: v1.6.0 · 刷题品牌 + 科目多题库 + 软件内编辑`、`draft: false`、`prerelease: false`、`published_at: 2026-12-29T16:02:12Z`；
   - 仓库 README 与本文档的发布状态、附件名与下载链接已同步为已发布状态。

## 六、常见问题

- **下载后双击 exe 提示缺少 dll / 没有反应**：只复制了 exe；请重新完整解压 zip，保持 exe 与同目录 dll、resources、locales 在一起。
- **运行后还是旧名字 / 旧蓝色 C 图标**：多半是打开了旧版 v1.3.2 文件夹，或桌面快捷方式仍指向旧 exe；核对文件名应为 `刷题液态玻璃.exe`，并重新创建快捷方式。Windows 图标缓存偶尔未刷新，注销或重启资源管理器后恢复。
- **SmartScreen 提示「Windows 已保护你的电脑」**：未签名的本地构建常见提示；点「更多信息 → 仍要运行」。如果校验哈希不一致则不要运行。
- **进度不见了**：确认仍在本机同一 Windows 用户下运行；数据目录固定为 `%APPDATA%\C语言刷题液态玻璃`（v1.6.0 改名后沿用旧目录），不要手动删除；换机请用导出的进度 JSON 恢复。
- **Release 页面仍是旧版 / 看不到 v1.6.0**：先强制刷新（Ctrl+F5）或直接打开 <https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.6.0>；v1.6.0 已于 2026-12-29 发布并标记 Latest，若仍异常请检查是否打开了旧浏览器缓存页面。
- **下载的附件名和本地 zip 名不一样**：GitHub 会过滤中文文件名，Release 附件实际名为 `shuati-liquid-glass-v1.6.0-win-x64.zip`，与本地 `刷题液态玻璃-v1.6.0-win-x64.zip` 是同一个包，可用 SHA-256 核对。
- **zip 太大无法提交到仓库**：这是预期行为；仓库正文只放源码文本、文档和示例 JSON，安装包统一走 Release 附件，不要拆包硬塞进仓库。
