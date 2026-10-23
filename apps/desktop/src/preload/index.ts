import { contextBridge, ipcRenderer } from 'electron';

const electronAPI = {
  registerHotkey: (accelerator: string): Promise<boolean> => ipcRenderer.invoke('register-hotkey', accelerator),
  onHotkeyPressed: (callback: () => void): (() => void) => {
    ipcRenderer.on('hotkey-pressed', callback);
    return () => ipcRenderer.removeListener('hotkey-pressed', callback);
  },
  toggleClickThrough: (enabled: boolean): Promise<void> => ipcRenderer.invoke('toggle-click-through', enabled),
  setAutoLaunch: (enabled: boolean): Promise<void> => ipcRenderer.invoke('set-auto-launch', enabled),
  minimizeToTray: (): void => ipcRenderer.send('minimize-to-tray'),
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
