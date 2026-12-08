import { ipcMain } from 'electron/main';
import { runCommand, runWineCommand } from './run-command';

async function checkMagick() {
  try {
    await runCommand('magick', ['-version']);
    return true;
  } catch (e) {
    return false;
  }
}

async function checkTexconv() {
  try {
    await runWineCommand('~/.local/bin/texconv.exe', ['--version']);
    return true;
  } catch (e) {
    return false;
  }
}

ipcMain.handle('health:magick', checkMagick);
ipcMain.handle('health:texconv', checkTexconv);
