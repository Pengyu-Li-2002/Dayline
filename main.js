const { app, BrowserWindow, Menu, shell, screen } = require('electron');
const path = require('path');
const fs = require('fs');

// Windows 通知需要 AppUserModelID，否则到点提醒不会弹出
app.setAppUserModelId('com.planner.desktop');

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();

let win = null;

const stateFile = () => path.join(app.getPath('userData'), 'window-state.json');

function loadState() {
  try {
    const s = JSON.parse(fs.readFileSync(stateFile(), 'utf8'));
    return (s && typeof s === 'object') ? s : null;
  } catch (e) { return null; }
}

function saveState(w) {
  try {
    if (!w || w.isDestroyed()) return;
    const b = (typeof w.getNormalBounds === 'function') ? w.getNormalBounds() : w.getBounds();
    fs.writeFileSync(stateFile(), JSON.stringify({
      x: b.x, y: b.y, width: b.width, height: b.height, maximized: w.isMaximized()
    }));
  } catch (e) {}
}

function createWindow() {
  const st = loadState();
  const opts = {
    width: 1320,
    height: 880,
    minWidth: 900,
    minHeight: 620,
    backgroundColor: '#f8f7f4',
    title: '日程计划',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
      backgroundThrottling: false
    }
  };

  // 恢复上次的窗口位置与大小（越界则回落到默认）
  if (st && Number(st.width) >= 900 && Number(st.height) >= 620) {
    opts.width = Math.round(st.width);
    opts.height = Math.round(st.height);
    if (Number.isFinite(st.x) && Number.isFinite(st.y)) {
      const wa = screen.getDisplayMatching({
        x: st.x, y: st.y, width: opts.width, height: opts.height
      }).workArea;
      if (st.x > wa.x - 200 && st.x < wa.x + wa.width - 150 &&
          st.y > wa.y - 40 && st.y < wa.y + wa.height - 150) {
        opts.x = Math.round(st.x);
        opts.y = Math.round(st.y);
      }
    }
  }

  win = new BrowserWindow(opts);

  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  // 只允许停在本地页面：任何站外跳转都拦下，http(s) 交给系统浏览器
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) {
      e.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });

  win.on('page-title-updated', e => e.preventDefault());
  win.setTitle('日程计划');

  win.once('ready-to-show', () => {
    if (st && st.maximized) win.maximize();
    win.show();
    win.focus();
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.on('close', () => saveState(win));
  win.on('closed', () => { win = null; });
}

app.on('second-instance', () => {
  if (win) {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
