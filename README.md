# C 语言刷题 · 液态玻璃版 AI Generated

仿 iOS 26 液态玻璃风格的离线刷题桌面应用（Windows 10/11 x64）。内置 C 语言题库 335 题，支持导入高数、英语、思政等多科目 JSON 题库，支持离线数学公式排版（标准 LaTeX 与纯文本数学自动识别）。

## 下载

- **桌面版完整包（推荐）**：[CQuiz-LiquidGlass-v1.3.2-win-x64.zip](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/download/v1.3.2/CQuiz-LiquidGlass-v1.3.2-win-x64.zip) —— 解压后进入 `C语言刷题液态玻璃-v1.3.2-win-x64` 文件夹，双击 `C语言刷题液态玻璃.exe` 即可使用（请保留整个文件夹）。
- **单独 exe**：[CQuiz-LiquidGlass-v1.3.2-win-x64.exe](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/download/v1.3.2/CQuiz-LiquidGlass-v1.3.2-win-x64.exe) —— 即 `C语言刷题液态玻璃.exe`（约 180 MB），需配合同目录的 dll、resources 等文件运行，建议下载上面的完整压缩包。
- **Release 页面**：[v1.3.2 · 多科目 + 数学公式](https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.3.2)
- **网页版**：[C语言刷题液态玻璃.html](./C语言刷题液态玻璃.html) —— 单文件离线可用，浏览器直接打开。

> GitHub 仓库单文件上限为 100 MB，桌面版 exe 约 180 MB，因此 exe 与完整压缩包放在 Release 附件中；仓库里保存网页版和全部文档。

## 文件说明

| 文件 | 说明 |
|---|---|
| `C语言刷题液态玻璃.html` | 网页版（v1.3.2，单文件、离线可用、含 MathJax 公式排版） |
| `使用说明.txt` | 桌面版使用说明（v1.3.2） |
| `题库格式说明.md` | 科目题库 JSON 格式、字段说明、数学公式写法与符号表 |
| `示例题库-高数.json` | 高数示例题库（LaTeX 公式示例，可在 设置 → 科目与题库 导入） |
| `CQuiz-LiquidGlass-v1.3.2-win-x64.zip`（Release 附件） | 完整便携包（解压即用） |
| `CQuiz-LiquidGlass-v1.3.2-win-x64.exe`（Release 附件） | 单独主程序 exe |

## 版本亮点（v1.3.2）

- 内置 C 语言 335 题，支持随机 / 顺序刷题、章节筛选、错题本、统计与 Web Audio 音效；
- 多科目：设置 → 科目与题库 可导入高数、英语、思政等 JSON 题库包，各科进度独立保存；
- 数学公式：支持 `$...$` / `$$...$$` LaTeX，也能自动把 `lim(x→0) sin x / x`、`1/x`、`x²/2+C`、`∫₀¹ 2x dx` 等纯文本排成课本样式；
- 纯黑 / 纯白底色，Liquid Glass 液态玻璃界面，苹果式 Q 弹弹簧交互，扁平化蓝色 C 图标。

## 说明

- 进度只保存在本机（`%APPDATA%\C语言刷题液态玻璃`），换机可用 设置 → 导出进度 / 导入进度 备份恢复；
- C 语言题库参考答案由 AI 依据题干整理，仅供练习核对，存疑时请以教材为准。
