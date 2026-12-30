// 打包 Windows x64 便携版（与 v1.6.1 Release 的打包参数一致）
// 用法：在 desktop 目录执行 npm install，然后 npm run build
// 可选环境变量：CQUIZ_OUT 指定输出目录；CQUIZ_ZIPDIR 指定已下载的 Electron zip 所在目录（离线/内网环境）
// AI Generated
import './prepare.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { packager } from '@electron/packager';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(here, 'package.json'), 'utf8'));
const out = process.env.CQUIZ_OUT || path.join(here, 'out');

const appPaths = await packager({
  dir: here,
  out,
  name: '刷题液态玻璃',
  platform: 'win32',
  arch: 'x64',
  overwrite: true,
  asar: true,
  electronZipDir: process.env.CQUIZ_ZIPDIR || undefined,
  icon: path.join(here, 'icon.ico'),
  appVersion: pkg.version,
  appCopyright: 'Copyright © 2026 CRzeroG · AI Generated · MIT License',
  win32metadata: {
    CompanyName: 'CRzeroG',
    FileDescription: '刷题 · 液态玻璃 v' + pkg.version,
    ProductName: '刷题液态玻璃',
    OriginalFilename: '刷题液态玻璃.exe'
  },
  ignore: [/^\/out($|\/)/, /^\/node_modules($|\/)/, /\.txt$/, /smoke_/, /\.b64$/, /\.mjs$/]
});
console.log('PACKAGED\n' + appPaths.join('\n'));