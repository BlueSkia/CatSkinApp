import { ipcMain } from 'electron/main';
import { runCommand, runWineCommand } from './run-command';
import { getPenumbraModDir } from '../runners/penumbra-client';

export async function checkMagick() {
  try {
    await runCommand('magick', ['-version']);
    return true;
  } catch (e) {
    return false;
  }
}

export async function checkTexconv() {
  try {
    await runWineCommand('~/.local/bin/texconv.exe', ['--version']);
    return true;
  } catch (e) {
    return false;
  }
}

export async function checkPenumbra() {
  return getPenumbraModDir();
}

ipcMain.handle('health:magick', checkMagick);
ipcMain.handle('health:texconv', checkTexconv);
ipcMain.handle('health:penumbra', checkPenumbra);
