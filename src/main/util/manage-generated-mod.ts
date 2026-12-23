import * as fs from 'node:fs/promises';
import * as path from 'node:path';

import { getTempModPath } from './temp-path';
import { TEXTURE_KINDS } from '../data/constants';
import { store } from '../store';

// TODO: Create and manage temporary mod here, and copy into place
// i.e. create the directory structure of the mod only
// the files will be placed in the right spots later

// Once made, it will be copied into the penumbra dir as a new (or overwritten) mod

// TODO: Decide on a mod name that hopefully won't collide with anything

export async function prepareTempDir() {
  try {
    await fs.rm(
      getTempModPath(),
      { recursive: true, force: true }
    );
  } catch (e) {}

  try {
    await Promise.all(
      TEXTURE_KINDS.map(kind => {
        return fs.mkdir(
          path.join(getTempModPath(), 'files', kind),
          { recursive: true, mode: 0o755 },
        );
      }),
    );
  } catch (e) {}
}

function getInstalledGeneratedModDir() {
  const penumbraDir = store.get('penumbraDir');
  const generatedModName = store.get('generatedModName');

  return path.join(
    penumbraDir,
    generatedModName,
  );
}

export async function installTempDirAsMod() {
  await clearGeneratedModFiles();

  const modPath = getTempModPath();
  const targetDir = getInstalledGeneratedModDir();

  try {
    const exists = (await fs.stat(modPath)).isDirectory();

    if (!exists) {
      throw 'Generated mod missing!';
    }

    await fs.cp(
      modPath,
      targetDir,
      { recursive: true },
    );
  } catch (error) {
    return {
      success: false,
      message: `couldn't copy mod over`,
      error,
    };
  }

  return {
    success: true,
    path: targetDir,
  };
}

export async function clearGeneratedModFiles() {
  const dir = getInstalledGeneratedModDir();

  try {
    const exists = (await fs.stat(dir)).isDirectory();
    if (exists) {
      await fs.rm(
        path.join(dir, 'files'),
        { recursive: true, force: true },
      );
    }
  } catch (e) {}
}

export async function deleteGeneratedMod() {}
