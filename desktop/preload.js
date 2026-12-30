// 预加载脚本：把窗口控制能力暴露给页面（contextIsolation 下安全桥接）
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  minimize: () => ipcRenderer.send('win:minimize'),
  maximize: () => ipcRenderer.send('win:maximize'),
  close: () => ipcRenderer.send('win:close'),
  startDrag: () => ipcRenderer.send('win:startDrag'),
  isMaximized: () => ipcRenderer.invoke('win:isMax'),
  onMaxChange: (cb) => ipcRenderer.on('win:max', (e, v) => cb(!!v)),
  info: () => ipcRenderer.invoke('app:info'),
  /* v1.6.1 自动备份与恢复 */
  saveBackup: (kind, data) => ipcRenderer.invoke('backup:save', { kind, data }),
  listBackups: () => ipcRenderer.invoke('backup:list'),
  readBackup: (name) => ipcRenderer.invoke('backup:read', name),
  openBackups: () => ipcRenderer.invoke('backup:open'),
  backupsDir: () => ipcRenderer.invoke('backup:dir')
});