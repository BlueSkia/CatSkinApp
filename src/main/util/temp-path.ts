import { app, ipcMain } from 'electron/main';
import * as path from 'node:path';

export function getTempPath() {
  return path.join(
    app.getPath('temp'),
    app.getName(),
  );
}

export function getTempModPath() {
  return path.join(
    getTempPath(),
    'generatedMod',
  );
}

ipcMain.handle('info:temp-path', () => getTempPath());
