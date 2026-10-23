export interface ElectronAPI {
  registerHotkey: (accelerator: string) => Promise<boolean>;
  onHotkeyPressed: (callback: () => void) => () => void;
  toggleClickThrough: (enabled: boolean) => Promise<void>;
  setAutoLaunch: (enabled: boolean) => Promise<void>;
  minimizeToTray: () => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
