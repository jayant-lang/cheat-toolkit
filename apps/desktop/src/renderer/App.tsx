import React, { useEffect, useState } from 'react';

const DEFAULT_HOTKEY = 'CommandOrControl+Shift+Space';

function App() {
  const [isClickThrough, setIsClickThrough] = useState(true);
  const [autoLaunch, setAutoLaunch] = useState(false);
  const [hotkeyStatus, setHotkeyStatus] = useState('');

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    window.electronAPI.registerHotkey(DEFAULT_HOTKEY).then((success) => {
      setHotkeyStatus(success ? `Hotkey registered: ${DEFAULT_HOTKEY}` : 'Hotkey registration failed');
    });
    unsubscribe = window.electronAPI.onHotkeyPressed(() => {
      setIsClickThrough((prev) => !prev);
    });
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const handleClickThrough = () => {
    window.electronAPI.toggleClickThrough(!isClickThrough).then(() => {
      setIsClickThrough((prev) => !prev);
    });
  };

  const handleAutoLaunch = () => {
    window.electronAPI.setAutoLaunch(!autoLaunch).then(() => {
      setAutoLaunch((prev) => !prev);
    });
  };

  const handleMinimize = () => {
    window.electronAPI.minimizeToTray();
  };

  return (
    <div className={`overlay-container${isClickThrough ? '' : ' interactive'}`}>
      <div className="control-panel">
        <button onClick={handleClickThrough}>
          {isClickThrough ? 'Disable Click-Through' : 'Enable Click-Through'}
        </button>
        <button onClick={handleAutoLaunch}>
          {autoLaunch ? 'Disable Auto-Launch' : 'Enable Auto-Launch'}
        </button>
        <button onClick={handleMinimize}>Minimize to Tray</button>
        <div className="status-text">{hotkeyStatus}</div>
      </div>
      <div className="meeting-assistant-placeholder">
        Meeting Assistant UI (coming soon)
      </div>
    </div>
  );
}

export default App;
