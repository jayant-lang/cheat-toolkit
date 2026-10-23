import { app, BrowserWindow, Tray, Menu, globalShortcut, ipcMain, screen } from 'electron';
import { join } from 'path';
import { exec } from 'child_process';

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let isClickThrough = true;
let autoLaunchEnabled = false;

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;
  mainWindow = new BrowserWindow({
    width: width - 10,
    height: height - 10,
    x: 0,
    y: 0,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      webSecurity: true,
    },
  });
  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  mainWindow.setIgnoreMouseEvents(true, { forward: true });
  mainWindow.setVisibleOnAllWorkspaces(true);

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    mainWindow.loadFile(join(__dirname, '../../index.html'));
  }

  mainWindow.on('close', (e) => {
    if (tray) {
      e.preventDefault();
      mainWindow?.hide();
    }
  });
}

function setupTray() {
  tray = new Tray(join(__dirname, '../../resources/icon.ico'));
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show/Hide',
      click: () => {
        if (mainWindow?.isVisible()) {
          mainWindow.hide();
        } else {
          mainWindow?.show();
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.quit();
      },
    },
  ]);
  tray.setToolTip('Cluely');
  tray.setContextMenu(contextMenu);
  tray.on('click', () => {
    if (mainWindow?.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow?.show();
    }
  });
}

function setAutoLaunch(enabled: boolean) {
  const exePath = process.execPath.replace(/\\/g, '/');
  const regKey = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run';
  const appName = 'Cluely';
  if (enabled) {
    exec(`reg add "${regKey}" /v "${appName}" /t REG_SZ /d "${exePath}" /f`, () => {});
  } else {
    exec(`reg delete "${regKey}" /v "${appName}" /f`, () => {});
  }
  autoLaunchEnabled = enabled;
}

function registerHotkey(accelerator: string) {
  globalShortcut.unregisterAll();
  return globalShortcut.register(accelerator, () => {
    mainWindow?.show();
    mainWindow?.focus();
    mainWindow?.webContents.send('hotkey-pressed');
  });
}

app.on('second-instance', () => {
  if (mainWindow) {
    if (!mainWindow.isVisible()) mainWindow.show();
    mainWindow.focus();
  }
});

app.on('window-all-closed', () => {
  // Do not quit, keep running in tray
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.whenReady().then(() => {
  if (!app.requestSingleInstanceLock()) {
    app.quit();
    return;
  }
  createWindow();
  setupTray();

  ipcMain.handle('register-hotkey', async (_e, accelerator: string) => {
    return registerHotkey(accelerator);
  });
  ipcMain.handle('toggle-click-through', (_e, enabled: boolean) => {
    isClickThrough = enabled;
    mainWindow?.setIgnoreMouseEvents(enabled, { forward: true });
  });
  ipcMain.handle('set-auto-launch', (_e, enabled: boolean) => {
    setAutoLaunch(enabled);
  });
  ipcMain.on('minimize-to-tray', () => {
    mainWindow?.hide();
  });
});
