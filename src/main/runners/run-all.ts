import { ipcMain } from 'electron/main';
import { bakeTexture } from './bake-texture';
import { pngToDDS } from './png-to-dds';
import { ddsToTex } from './dds-to-tex';
import { createMeta } from './create-meta';
import { generateStacks } from '../presets/preset-stacks';
import { installTempDirAsMod, prepareTempDir } from '../util/manage-generated-mod';
import { fakeReloadMod, redrawSelf } from './penumbra-client';

import type { FullParsedPreset } from '#types/preset.js';

async function runAll(
  parsed: FullParsedPreset,
  modMeta: Record<string, any>,
  redraw = false,
) {
  const { preset } = parsed;
  console.info('running all');
  console.dir(preset);
  console.dir(modMeta);
  console.info('redraw?', redraw);

  const stacks = generateStacks(parsed.preset);
  console.info('generated stacks');
  console.dir(stacks);

  await prepareTempDir();

  try {
    const runResult = await Promise.all(stacks.map(async stack => {
      const bakeResult = await bakeTexture(stack);
      const toDDSResult = await pngToDDS(bakeResult.path!);
      const toTexResult = await ddsToTex(toDDSResult.path!);
      return toTexResult;
    }));

    await createMeta(modMeta);
    await installTempDirAsMod();
    await fakeReloadMod();
    if (redraw) {
      await redrawSelf();
    }

    return runResult;
  } catch (e) {
    throw e;
  }
}

ipcMain.handle('catskin:run', async (_, preset, modMeta, redraw) => await runAll(preset, modMeta, redraw));
