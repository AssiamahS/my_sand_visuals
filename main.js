const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false, // we don’t need Node in the renderer
      contextIsolation: true
    }
  });

  // Load index.html as a file
  win.loadFile('index.html');

  // Optional: open DevTools to check console errors
  // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);
