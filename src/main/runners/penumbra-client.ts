import { ipcMain, net } from 'electron/main';
import { store } from '../store';

const apiPrefix = 'http://localhost:42069/api';

export async function getPenumbraModDir() {
  try {
      const res = await net.fetch(`${apiPrefix}/moddirectory`);
      const text = await res.text();
      console.info(text);
    } catch (e) {
      console.warn('No penumbra');
      console.error(e);
      throw e;
    }
}

export async function fakeReloadMod() {
  const modName = store.get('generatedModName');

  try {
    await net.fetch(`${apiPrefix}/reloadmod`, {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: JSON.stringify({
        Name: modName,
        Path: modName,
      }),
    });

    await net.fetch(`${apiPrefix}/setmodsettings`, {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: JSON.stringify({
        ModName: modName,
        ModPath: modName,
        Priority: 666,
        State: false,
      }),
    });

    await new Promise(res => setTimeout(res, 125))

    await net.fetch(`${apiPrefix}/setmodsettings`, {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: JSON.stringify({
        ModName: modName,
        ModPath: modName,
        Priority: 666,
        State: true,
      }),
    });
  } catch (e) {
    console.error(e);
    throw e;
  }
}

export async function redrawSelf() {
  try {
    await net.fetch(`${apiPrefix}/redraw`, {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: JSON.stringify({ ObjectTableIndex: 0 }),
    });
  } catch (e) {
    console.error(e);
    throw e;
  }
}

ipcMain.handle('penumbra:fake-reload-mod', () => {});
ipcMain.handle('penumbra:focus-mod', () => {});
ipcMain.handle('penumbra:redraw-self', () => {});
ipcMain.handle('penumbra:remove-generated-mod', () => {}); // disable first, then remove
