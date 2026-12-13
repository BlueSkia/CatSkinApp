import { ipcMain, net } from 'electron/main';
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

async function checkPenumbra() {
  try {
    const res = await net.fetch('http://localhost:42069/api/moddirectory');
    const text = await res.text();
    console.info(text);
  } catch (e) {
    console.warn('No penumbra');
    console.error(e);
    throw e;
  }
}

ipcMain.handle('health:magick', checkMagick);
ipcMain.handle('health:texconv', checkTexconv);
ipcMain.handle('health:penumbra', checkPenumbra);
