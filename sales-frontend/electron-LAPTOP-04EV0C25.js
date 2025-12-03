const { app, BrowserWindow } = require('electron');
const path = require('path');
const { exec } = require('child_process');

let serverProcess;

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // تحديد المسار الكامل لواجهة React داخل build
  const startUrl = path.join(__dirname, 'sales-frontend', 'build', 'index.html');
  console.log("🔍 Loading frontend from:", startUrl);

  // تحميل الواجهة
  win.loadURL(`file://${startUrl}`);
}

app.whenReady().then(() => {
  // تشغيل السيرفر الخلفي server.js
  serverProcess = exec('node server.js', { cwd: __dirname });
  console.log('✅ Server started...');

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
    if (serverProcess) serverProcess.kill();
  }
});
