import { ipcMain } from 'electron/main';
import * as fs from 'node:fs/promises';

import { store } from '../store';

async function listPresets() {
  const presetsDir = store.get('presetsDir') as string;

  if (!presetsDir) {
    return [];
  }

  try {
    const files = await fs.readdir(
      presetsDir,
      {
        withFileTypes: true,
        recursive: true,
      },
    );

    const results = files
      .filter(f => f.isFile() && f.name.endsWith('.toml'))
      .map(f => {
        const subdirs = f.parentPath.replace(presetsDir, '');
        const fullPath = `${f.parentPath}/${f.name}`;
        const relativePath = subdirs ? `${subdirs}/${f.name}` : f.name;

        return {
          relativePath,
          fullPath,
        };
      })
      .toSorted((a, b) => {
        if (a.fullPath > b.fullPath) return -1;
        if (a.fullPath < b.fullPath) return 1;
        return 0;
      });

    return results;
  } catch (e) {
    console.error('Unable to list presets');
    console.error(e);
    return [];
  }
}

ipcMain.handle('presets:list', () => listPresets());
