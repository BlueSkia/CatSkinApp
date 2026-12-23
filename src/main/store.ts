import { ipcMain } from 'electron/main';
import Store from 'electron-store';

import type { AppSettings } from '#types/app-settings.d.ts';

type SettingsStore = {
  presetsDir: string,
  assetsDir: string,
  penumbraDir: string,
  generatedModName: string,
};

const schema = {
  presetsDir: {
    type: 'string',
    default: '',
  },
  assetsDir: {
    type: 'string',
    default: '',
  },
  penumbraDir: {
    type: 'string',
    default: '',
  },
  generatedModName: {
    type: 'string',
    default: 'Generated CatSkin',
  },
};

export const store = new Store<SettingsStore>({ schema });

ipcMain.handle('store:get', (_, key: string) => store.get(key));
ipcMain.on('store:set', (_, key: string, value: any) => {
  console.log(`setting key ${key}`);
  console.log(value);
  store.set(key, value);
});

ipcMain.handle('store:getStore', () => store.store);
ipcMain.on('store:setStore', (_, settings: AppSettings) => {
  console.log('setting store');
  console.dir(settings);
  store.store = settings;
});
