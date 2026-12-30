// 准备运行/打包所需文件：把仓库根目录的 v1.6.4 单文件网页版复制为 index.html，并把文本编码的 icon.ico.b64 还原为 icon.ico
// AI Generated
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const candidates = [
  process.env.CQUIZ_HTML,
  path.join(root, '刷题液态玻璃-v1.6.4.html'),
  path.join(root, '刷题液态玻璃-v1.6.3.html'),
  path.join(root, '刷题液态玻璃-v1.6.2.html'),
  path.join(root, '刷题液态玻璃-v1.6.1.html'),
  path.join(root, '刷题液态玻璃-v1.6.0.html')
].filter(Boolean);
const html = candidates.find(p => fs.existsSync(p));
if (!html) {
  console.error('找不到单文件网页版 HTML。请确认仓库根目录存在 刷题液态玻璃-v1.6.4.html，或设置环境变量 CQUIZ_HTML 指向它。');
  process.exit(1);
}
fs.copyFileSync(html, path.join(here, 'index.html'));
const b64 = path.join(here, 'icon.ico.b64');
if (fs.existsSync(b64) && !fs.existsSync(path.join(here, 'icon.ico'))) {
  fs.writeFileSync(path.join(here, 'icon.ico'), Buffer.from(fs.readFileSync(b64, 'utf8').trim(), 'base64'));
}
console.log('prepared index.html <- ' + html);