// 刷题 · Electron 主进程（多科目 → 多题库，离线运行）
const { app, BrowserWindow, ipcMain, Menu, shell } = require('electron');
const path = require('path');
const os = require('os');
const fs = require('fs');

const isSmoke = process.env.CQUIZ_SMOKE === '1';
if (isSmoke) app.setPath('userData', path.join(os.tmpdir(), 'shuati-smoke-profile'));
// 内部数据目录沿用旧路径，保证历史科目、题库、日期统计与刷题进度无缝继承
else app.setPath('userData', path.join(app.getPath('appData'), 'C语言刷题液态玻璃'));

// 只允许运行一个实例：再次双击 exe 时激活已有窗口
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  let win = null;
  const isSmoke = process.env.CQUIZ_SMOKE === '1';

  function createWindow() {
    win = new BrowserWindow({
      width: 1260,
      height: 880,
      minWidth: 880,
      minHeight: 600,
      frame: false,
      show: false,
      backgroundColor: '#000000',
      title: '刷题',
      icon: path.join(__dirname, 'icon.ico'),
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
        spellcheck: false
      }
    });

    win.loadFile(path.join(__dirname, 'index.html'));

    win.once('ready-to-show', () => {
      if (!isSmoke) win.show();
    });

    // 外链一律用系统浏览器打开
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:/i.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.webContents.on('will-navigate', (e, url) => {
      if (!url.startsWith('file:')) e.preventDefault();
    });

    // F11 全屏 / Ctrl+Shift+I 开发者工具（调试用）
    win.webContents.on('before-input-event', (e, input) => {
      if (input.type !== 'keyDown') return;
      if (input.key === 'F11') {
        win.setFullScreen(!win.isFullScreen());
        e.preventDefault();
      }
    });

    if (isSmoke) runSmokeTest(win);

    // 最大化/还原状态通知页面，用于切换右上角 □ / ❐ 图标
    win.on('maximize', () => win.webContents.send('win:max', true));
    win.on('unmaximize', () => win.webContents.send('win:max', false));
  }

  ipcMain.handle('win:isMax', (e) => {
    const w = BrowserWindow.fromWebContents(e.sender);
    return !!(w && w.isMaximized());
  });
  ipcMain.on('win:minimize', (e) => {
    const w = BrowserWindow.fromWebContents(e.sender);
    if (w) w.minimize();
  });
  ipcMain.on('win:maximize', (e) => {
    const w = BrowserWindow.fromWebContents(e.sender);
    if (!w) return;
    if (w.isMaximized()) w.unmaximize(); else w.maximize();
  });
  ipcMain.on('win:close', (e) => {
    const w = BrowserWindow.fromWebContents(e.sender);
    if (w) w.close();
  });
  // 拖拽兜底：页面按下拖拽区时，交给系统接管窗口移动（Windows/macOS 支持）
  ipcMain.on('win:startDrag', (e) => {
    const w = BrowserWindow.fromWebContents(e.sender);
    if (!w) return;
    if (w.isMaximized() || w.isFullScreen()) return;
    try { w.startSystemMove(); } catch (err) {}
  });

  ipcMain.handle('app:info', () => ({
    version: app.getVersion(),
    electron: process.versions.electron,
    chrome: process.versions.chrome
  }));

  /* ---------- v1.6.1 数据安全：本地滚动备份（临时文件 + rename 原子写入） ---------- */
  const BACKUP_KINDS = ['before-restore', 'before-import', 'before-delete', 'before-reset', 'smoke-test', 'manual', 'auto'];
  function backupsDir() {
    const dir = path.join(app.getPath('userData'), 'backups');
    fs.mkdirSync(dir, { recursive: true });
    return dir;
  }
  function backupKindOf(name) {
    for (const k of BACKUP_KINDS) if (name.startsWith(k + '-')) return k;
    return 'backup';
  }
  function listBackupFiles(dir) {
    const out = [];
    try {
      for (const name of fs.readdirSync(dir)) {
        if (!name.endsWith('.json')) continue;
        try { const st = fs.statSync(path.join(dir, name)); out.push({ name, size: st.size, mtime: st.mtimeMs, kind: backupKindOf(name) }); } catch (e) {}
      }
    } catch (e) {}
    out.sort((a, b) => b.mtime - a.mtime);
    return out;
  }
  ipcMain.handle('backup:save', (e, payload) => {
    try {
      const kind = String(payload && payload.kind || 'manual').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'manual';
      const data = String(payload && payload.data != null ? payload.data : '');
      if (!data || data.length > 80 * 1024 * 1024) return { ok: false, error: '备份内容为空或过大' };
      const dir = backupsDir();
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      const name = kind + '-' + stamp + '-' + Math.random().toString(36).slice(2, 6) + '.json';
      const tmp = path.join(dir, name + '.tmp');
      fs.writeFileSync(tmp, data, 'utf8');
      fs.renameSync(tmp, path.join(dir, name));
      const keep = kind === 'auto' ? 12 : 30;
      const same = listBackupFiles(dir).filter(f => f.kind === kind);
      same.slice(keep).forEach(f => { try { fs.unlinkSync(path.join(dir, f.name)); } catch (e2) {} });
      return { ok: true, name, kind, path: path.join(dir, name), size: Buffer.byteLength(data, 'utf8') };
    } catch (err) { return { ok: false, error: err && err.message ? err.message : String(err) }; }
  });
  ipcMain.handle('backup:list', () => listBackupFiles(backupsDir()));
  ipcMain.handle('backup:read', (e, name) => {
    try {
      const n = String(name || '');
      if (!n || n !== path.basename(n) || !n.endsWith('.json')) return { ok: false, error: '备份文件名无效' };
      const dir = backupsDir();
      const p = path.join(dir, n);
      if (path.dirname(p) !== dir) return { ok: false, error: '备份路径无效' };
      if (!fs.existsSync(p)) return { ok: false, error: '备份文件不存在' };
      return { ok: true, data: fs.readFileSync(p, 'utf8'), name: n };
    } catch (err) { return { ok: false, error: err && err.message ? err.message : String(err) }; }
  });
  ipcMain.handle('backup:open', () => {
    try { const dir = backupsDir(); const err = shell.openPath(dir); return Promise.resolve(err).then(x => ({ ok: !x, error: x || '', dir })); }
    catch (err) { return { ok: false, error: err && err.message ? err.message : String(err) }; }
  });
  ipcMain.handle('backup:dir', () => backupsDir());

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });

  app.on('window-all-closed', () => {
    app.quit();
  });

  // 冒烟测试：验证页面加载、localStorage、preload 桥接与答题流程
  function runSmokeTest(w) {
    w.webContents.once('did-finish-load', async () => {
      try {
        const out = await w.webContents.executeJavaScript(`(async () => {
          const r = [];
          r.push('electron=' + document.documentElement.classList.contains('is-electron'));
          r.push('desktopAPI=' + (typeof window.desktopAPI));
          r.push('winctl=' + getComputedStyle(document.getElementById('winctl')).display + ' btns=' + document.querySelectorAll('.wc').length);
          r.push('lightsHidden=' + (getComputedStyle(document.querySelector('.lights')).display === 'none'));
          r.push('brand=' + (document.getElementById('brandName') || {}).textContent + '/logo=' + document.querySelectorAll('#brandLogo svg path').length);
          r.push('maxTitle=' + document.getElementById('wcMax').title);
          r.push('qcount=' + QS.length);
          S.settings.theme = 'light'; S.prog = {}; S.wrong = []; save();
          const id = QS.find(q => q.t === 's').i;
          startSession([id], 'random', 'smoke');
          document.querySelector('#options .opt').click();
          r.push('afterAnswer prog=' + Object.keys(S.prog).length + ' wrong=' + S.wrong.length);
          const raw = localStorage.getItem(LS_KEY);
          r.push('localStorage=' + (raw && raw.length > 10));
          r.push('sound=' + S.settings.sound);
          const mp = { format: 'cquiz-subject-v1', id: 'smoke-math', name: '数学冒烟', badge: '数', chapters: ['第一章'], questions: [{ i: 1, c: 0, t: 's', n: 1, st: '极限 lim(x→0) sin x / x', o: ['0', '1/x'], a: 'B', e: 'x²/2 + C' }] };
          importSubjectPack(JSON.stringify(mp), true);
          SESS = null; startSession([1], 'random', 'smoke-math');
          document.querySelector('#options .opt').click();
          for (let k = 0; k < 30 && !document.querySelectorAll('mjx-container').length; k++) await new Promise(r => setTimeout(r, 100));
          r.push('math=' + document.querySelectorAll('mjx-container').length + '/err=' + document.querySelectorAll('mjx-merror').length);
          r.push('appVer=' + APP_VERSION);
          // --- v1.6.1 审核状态 / 纠错 ---
          const revBtn = document.getElementById('btnReviewToggle');
          r.push('reviewInit=' + (document.querySelector('.pill.rev') ? document.querySelector('.pill.rev').className : 'none'));
          if (revBtn) revBtn.click();
          const revKey = Object.keys(REVIEWS).find(k => k.indexOf('smoke-math::') === 0);
          r.push('reviewMarked=' + (!!revKey && REVIEWS[revKey].status === 'human_verified' && !!document.querySelector('.pill.rev.human')));
          const repBtn = document.getElementById('btnReport'); if (repBtn) repBtn.click();
          const rpDesc = document.getElementById('rpDesc'); if (rpDesc) rpDesc.value = '冒烟测试：解析公式疑似缺负号';
          const rpSave = document.getElementById('rpSave'); if (rpSave) rpSave.click();
          r.push('reportSaved=' + (REPORTS.length === 1 && REPORTS[0].questionId === 1 && /^cquiz_reports_v1/.test(REPORT_KEY) && !!localStorage.getItem(REPORT_KEY)));
          // --- 严格校验：JSON 路径报错与重复题号 ---
          let emsg = '';
          try { parseImportPayload(JSON.stringify({ format: 'cquiz-subject-v2', id: 'bad', name: '坏', banks: [{ id: 'b', name: 'B', chapters: ['c'], questions: [{ i: 1, c: 2, t: 's', st: 'x', o: ['a', 'b'], a: 'A' }] }] })); } catch (e) { emsg = e.message; }
          r.push('strictC=' + (/banks\\[0\\]\\.questions\\[0\\]\\.c/.test(emsg) && /超出范围/.test(emsg)));
          emsg = '';
          try { parseImportPayload(JSON.stringify({ format: 'cquiz-subject-v2', id: 'bad', name: '坏', banks: [{ id: 'b', name: 'B', chapters: ['c'], questions: [{ i: 1, c: 0, t: 's', st: 'x', o: ['a', 'b'], a: 'A' }, { i: 1, c: 0, t: 's', st: 'y', o: ['a', 'b'], a: 'B' }] }] })); } catch (e) { emsg = e.message; }
          r.push('strictDup=' + (/banks\\[0\\]\\.questions\\[1\\]\\.i/.test(emsg) && /重复/.test(emsg)));
          // --- 同 id 更新合并 / 进度失效清理 ---
          const pu1 = { format: 'cquiz-subject-v2', id: 'smoke-up', name: '冒烟升级', badge: '冒', banks: [{ id: 'b1', name: 'B1', chapters: ['C1'], questions: [{ i: 1, c: 0, t: 's', st: '旧题 1', o: ['a', 'b'], a: 'A' }, { i: 2, c: 0, t: 'f', st: '旧题 2', a: '答案' }] }] };
          const ok1 = importSubjectPack(JSON.stringify(pu1), true);
          SESS = null; startSession([1], 'random', 'smoke-up'); document.querySelector('#options .opt').click();
          const progBefore = Object.keys(S.subs['smoke-up'].banks.b1.prog).length;
          const pu2 = { format: 'cquiz-subject-v2', id: 'smoke-up', name: '冒烟升级', badge: '冒', banks: [{ id: 'b1', name: 'B1', chapters: ['C1'], questions: [{ i: 1, c: 0, t: 's', st: '新题 1', o: ['a', 'b'], a: 'B' }, { i: 3, c: 0, t: 'f', st: '新题 3', a: '答' }] }] };
          const ok2 = importBankPack(JSON.stringify(pu2), 'smoke-up');
          const upSub = getSubject('smoke-up');
          r.push('updateMerge=' + (ok1 && ok2 && upSub.banks.length === 1 && upSub.banks[0].questions.length === 2 && progBefore === 1 && Object.keys(S.subs['smoke-up'].banks.b1.prog).length === 0) + '/banks=' + upSub.banks.length + '/qs=' + upSub.banks[0].questions.length + '/prog=' + progBefore + '->' + Object.keys(S.subs['smoke-up'].banks.b1.prog).length);
          // --- 完整备份 / 原子备份 API ---
          const bkObj = buildFullBackup();
          const bkStr = JSON.stringify(bkObj);
          r.push('backupShape=' + (bkObj.format === BACKUP_FORMAT && bkObj.subjects.some(s => s.id === 'smoke-up') && bkObj.reports.length === 1 && Object.keys(bkObj.reviews).length >= 1));
          applyFullBackupObject(JSON.parse(bkStr));
          r.push('backupRestore=' + (getSubject('smoke-up').banks.length === 1 && getSubject('smoke-up').banks[0].questions.length === 2 && REPORTS.length === 1));
          const br = await window.desktopAPI.saveBackup('smoke-test', '{"ok":1}');
          const bl = await window.desktopAPI.listBackups();
          const rd = await window.desktopAPI.readBackup(br.name);
          await new Promise(res => setTimeout(res, 1900));
          const bl2 = await window.desktopAPI.listBackups();
          r.push('backupAPI=' + (!!(br.ok && bl.some(x => x.name === br.name) && rd.ok && rd.data === '{"ok":1}')) + '/preImport=' + bl2.some(x => x.kind === 'before-import') + '/auto=' + bl2.some(x => x.kind === 'auto'));
          // --- v1.6.2 版本号 / 检查更新 / GitHub 链接 ---
          r.push('verUI=' + (document.getElementById('sideVer').textContent === 'v' + APP_VERSION && /github\\.com\\/CRzeroG\\/c-quiz-liquid-glass/.test(document.getElementById('sideRepo').href)));
          go('settings');
          const aboutOk = !!(document.getElementById('aboutCard') && document.getElementById('verPill') && document.getElementById('verPill').textContent === 'v' + APP_VERSION && document.getElementById('btnCheckUpdate') && /github\\.com\\/CRzeroG\\/c-quiz-liquid-glass/.test(document.getElementById('btnGithubRepo').href));
          applyUpdateRelease({ tag_name: 'v9.9.9', html_url: 'https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v9.9.9' });
          const updAvail = UPDATE.state === 'available' && !!document.getElementById('btnDownloadUpdate') && /发现新版本 v9\\.9\\.9/.test(document.getElementById('updateStatus').textContent);
          applyUpdateRelease({ tag_name: 'v1.7.0', html_url: 'https://github.com/CRzeroG/c-quiz-liquid-glass/releases/tag/v1.7.0' });
          const updLatest = UPDATE.state === 'latest' && document.getElementById('updateLink').style.display === 'none';
          const verCmp = compareVersions('v1.7.0', '1.6.4') === 1 && compareVersions('1.7.0', 'v1.7.0') === 0 && compareVersions('1.6.4', '1.7.0') === -1;
          r.push('about=' + aboutOk + '/updAvail=' + updAvail + '/updLatest=' + updLatest + '/verCmp=' + verCmp);
          // --- v1.6.3 拖拽导入：单文件 + 多文件（含备份文件跳过）---
          go('home');
          const dp1 = { format: 'cquiz-subject-v1', id: 'drop-smoke', name: '拖入冒烟', badge: '拖', chapters: ['第一章'], questions: [{ i: 1, c: 0, t: 's', st: '拖入测试题', o: ['对', '错'], a: 'A' }] };
          const dt1 = new DataTransfer();
          dt1.items.add(new File([JSON.stringify(dp1)], '拖入测试.json', { type: 'application/json' }));
          document.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: dt1 }));
          const veilShown = document.getElementById('dropVeil').classList.contains('show');
          document.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt1 }));
          let dropSingle = false;
          for (let k = 0; k < 60; k++) { await new Promise(res => setTimeout(res, 100)); if (allSubjects().some(s => s.id === 'drop-smoke' && s.name === '拖入冒烟')) { dropSingle = true; break; } }
          r.push('dropUI=' + veilShown + '/dropSingle=' + dropSingle + '/dropQs=' + getSubject('drop-smoke').banks[0].questions.length + '/veilHidden=' + !document.getElementById('dropVeil').classList.contains('show'));
          const fakeFile = { isFile: true, isDirectory: false, name: '嵌套.json', file: cb => cb(new File([JSON.stringify(dp1)], '嵌套.json', { type: 'application/json' })) };
          const fakeDir = { isFile: false, isDirectory: true, name: '题库文件夹', createReader: () => { let done = false; return { readEntries: cb => { if (done) cb([]); else { done = true; cb([fakeFile, { isFile: false, isDirectory: false, name: '说明.txt' }]); } } }; } };
          const dirRes = await resolveDropSnapshots([{ entry: fakeDir }]);
          r.push('dropDir=' + (dirRes.files.length === 1 && dirRes.files[0].path === '题库文件夹/嵌套.json'));
          const dpA = { format: 'cquiz-subject-v1', id: 'drop-a', name: '拖入甲', badge: '甲', chapters: ['C1'], questions: [{ i: 1, c: 0, t: 'f', st: '甲题', a: '答案' }] };
          const dpB = { format: 'cquiz-subject-v1', id: 'drop-b', name: '拖入乙', badge: '乙', chapters: ['C1'], questions: [{ i: 1, c: 0, t: 'f', st: '乙题', a: '答案' }] };
          const dt2 = new DataTransfer();
          dt2.items.add(new File([JSON.stringify(dpA)], '拖入甲.json', { type: 'application/json' }));
          dt2.items.add(new File([JSON.stringify({ format: 'cquiz-backup-v3', app: '刷题' })], '旧备份.json', { type: 'application/json' }));
          dt2.items.add(new File([JSON.stringify(dpB)], '拖入乙.json', { type: 'application/json' }));
          document.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt2 }));
          let dropMulti = false;
          for (let k = 0; k < 80; k++) { await new Promise(res => setTimeout(res, 100)); if (allSubjects().some(s => s.id === 'drop-a') && allSubjects().some(s => s.id === 'drop-b')) { dropMulti = true; break; } }
          await new Promise(res => setTimeout(res, 180));
          const dInfo = document.getElementById('modalRoot') ? document.getElementById('modalRoot').textContent : '';
          const dropDlg = !!document.getElementById('dlgInfoOk') && /跳过 1 个文件/.test(dInfo) && /完整备份/.test(dInfo) && /拖入甲/.test(dInfo) && /拖入乙/.test(dInfo);
          if (document.getElementById('dlgInfoOk')) document.getElementById('dlgInfoOk').click();
          r.push('dropMulti=' + dropMulti + '/dropDlg=' + dropDlg);
          document.getElementById('main').scrollTop = 99999;
          await new Promise(res => setTimeout(res, 450));
          const info = await window.desktopAPI.info();
          // --- v1.6.4 统计页：按日期排序 / 按日期与题库统计 ---
          go('stats');
          const todayKeyNow = todayStr();
          const statsToday = dailyEntryOf(todayKeyNow);
          const statsHasFlow = document.querySelectorAll('.daily-chart .dc-col').length === 14;
          S.daily['2026-01-02'] = { total: 4, correct: 3, wrong: 1, unknown: 0, banks: { 'smoke-math::b1': { subjectId: 'smoke-math', subjectName: '数学冒烟', bankId: 'b1', bankName: 'B1', total: 4, correct: 3, wrong: 1 } } };
          S.daily['2026-01-01'] = 2;
          go('stats');
          const orderDesc = Array.from(document.querySelectorAll('.daily-row')).map(x => x.dataset.date);
          const descOk = orderDesc[orderDesc.length - 2] === '2026-01-02' && orderDesc[orderDesc.length - 1] === '2026-01-01' && orderDesc.indexOf(todayKeyNow) === 0;
          document.getElementById('btnDailySort').click();
          const orderAsc = Array.from(document.querySelectorAll('.daily-row')).map(x => x.dataset.date);
          const ascOk = orderAsc[0] === '2026-01-01' && orderAsc[1] === '2026-01-02' && orderAsc[orderAsc.length - 1] === todayKeyNow;
          document.getElementById('btnDailySort').click();
          document.querySelector('#statsRangeSeg button[data-stats-range="7"]').click();
          const range7 = Array.from(document.querySelectorAll('.daily-row')).map(x => x.dataset.date);
          const range7Ok = range7.length === 1 && range7[0] === todayKeyNow;
          document.querySelector('#statsRangeSeg button[data-stats-range="all"]').click();
          const legacyRow = document.querySelector('.daily-row[data-date="2026-01-01"]');
          const legacyOk = !!legacyRow && /旧版记录/.test(legacyRow.textContent) && /—/.test(legacyRow.textContent);
          const todayRowNow = document.querySelector('.daily-row[data-date="' + todayKeyNow + '"]');
          const bankChips = todayRowNow ? todayRowNow.querySelectorAll('.db-chip').length : 0;
          r.push('statsDaily=' + (!!statsToday && statsToday.total >= 1 && statsHasFlow) + '/desc=' + descOk + '/asc=' + ascOk + '/range7=' + range7Ok + '/legacy=' + legacyOk + '/bankChips=' + bankChips + '/norm=' + (normalizeDailyEntry(5).unknown === 5 && normalizeDailyEntry(5).total === 5));
          // --- v1.7.0 品牌与去塑料感界面检查 ---
          const noBrandGlass = !document.title.includes('液态玻璃') && !document.body.innerText.includes('液态玻璃') && (!document.getElementById('aboutVersion') || document.getElementById('aboutVersion').textContent.indexOf('刷题 v') === 0);
          const heroBg = getComputedStyle(document.querySelector('.hero') || document.createElement('div')).backgroundImage;
          const cardBackdrop = getComputedStyle(document.querySelector('.card') || document.createElement('div')).backdropFilter;
          const rimBefore = getComputedStyle(document.querySelector('.card') || document.createElement('div'), '::before').display;
          const svgGrads = document.querySelectorAll('#brandLogo svg linearGradient,#brandLogo svg radialGradient').length;
          const flatOk = (heroBg === 'none' || heroBg === '') && (cardBackdrop === 'none' || cardBackdrop === '') && (rimBefore === 'none' || rimBefore === '') && svgGrads === 0; r.push('cleanBrand=' + noBrandGlass + '/flatUI=' + flatOk + (flatOk ? '' : '/vals=' + heroBg + ',' + cardBackdrop + ',' + rimBefore + ',' + svgGrads));
          r.push('ver=' + info.version + '/' + info.electron);
          return r.join(' | ');
        })()`);
        console.log('SMOKE_OK ' + out);
        try {
          const fs = require('fs');
          await w.webContents.executeJavaScript('localStorage.clear(); location.reload();');
          await new Promise(r => setTimeout(r, 1700));
          const img = await w.webContents.capturePage();
          fs.writeFileSync(path.join(os.tmpdir(), 'shuati-shot.png'), img.toPNG());
        } catch (e2) { console.log('SHOT_FAIL ' + e2.message); }
      } catch (err) {
        console.log('SMOKE_FAIL ' + (err && err.message));
        process.exitCode = 1;
      }
      app.quit();
    });
  }
}