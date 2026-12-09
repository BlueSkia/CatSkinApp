import { ipcMain, dialog } from 'electron/main';

function pickDirectory() {
  return dialog.showOpenDialog({
    properties: ['openDirectory'],
  });
}

ipcMain.handle('picker:dir', () => pickDirectory());
