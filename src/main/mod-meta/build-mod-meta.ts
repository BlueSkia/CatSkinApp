import { ipcMain } from 'electron/main';
import * as R from 'ramda';

import { bodyPaths, facePaths } from '../data/game-paths';

function generateBodyRedirects(bodyPreset, targetRace) {
  console.info('generating body redirects');

  const { diffuse, normal, mask, layout } = bodyPreset;
  const baseRace = R.init(targetRace);
  const gender = R.last(targetRace);

  const racesForLayout = bodyPaths[layout];

  const finalRedirects = {};

  let redirectsAvailable: any;

  if (layout === 'vanilla') {
    redirectsAvailable = racesForLayout[targetRace];
    if (!redirectsAvailable) {
      redirectsAvailable = racesForLayout[`common${gender}`]
    }
  } else {
    redirectsAvailable = racesForLayout[baseRace];
    if (!redirectsAvailable) {
      redirectsAvailable = racesForLayout.common;
    }
  }

  if (diffuse) {
    finalRedirects[redirectsAvailable.base] = `files\\body\\${layout}_base.tex`;
  }

  if (normal) {
    finalRedirects[redirectsAvailable.norm] = `files\\body\\${layout}_norm.tex`;
  }

  if (mask) {
    finalRedirects[redirectsAvailable.mask] = `files\\body\\${layout}_mask.tex`;
  }

  return finalRedirects;
}

function generateFaceRedirects(facePreset, targetRace, asym = false) {
  console.info(`generating ${asym ? 'asym' : ''}face redirects`);

  const { diffuse, normal, mask, targets } = facePreset;

  const racesForLayout = asym ? facePaths.asymfaces : facePaths.vanilla;
  const racesKeys = Object.keys(racesForLayout);
  const matching = racesKeys.filter(v => v.startsWith(targetRace));

  const finalRedirects = {};

  matching.forEach(v => {
    const matchingRedirects: any[] = racesForLayout[v];

    if (diffuse) {
      matchingRedirects.forEach((redir, index) => {
        if (!targets || targets.includes(index + 1)) {
          finalRedirects[redir.base] = `files\\${asym ? 'asym' : ''}face\\base.tex`;
        }
      });
    }

    if (normal) {
      matchingRedirects.forEach((redir, index) => {
        if (!targets || targets.includes(index + 1)) {
          finalRedirects[redir.norm] = `files\\${asym ? 'asym' : ''}face\\norm.tex`;
        }
      });
    }

    if (mask) {
      matchingRedirects.forEach((redir, index) => {
        if (!targets || targets.includes(index + 1)) {
          finalRedirects[redir.mask] = `files\\${asym ? 'asym' : ''}face\\mask.tex`;
        }
      });
    }
  });

  return finalRedirects;
}

function generateModMeta(preset: any) {
  console.info('generating meta.json');

  if (preset.template) {
    console.warn('Preset is template, do not output anything');
    return '';
  }

  const targetRace: string = preset.target;

  const hasBody = Boolean(preset.body);
  const hasFace = Boolean(preset.face);
  const hasAsymface = Boolean(preset.asymface);

  const meta = {
    FileVersion: 4,
    Name: 'Generated CatSkin',
    Author: 'CatSkin',
    Version: '1.0',
    DefaultData: {
      Files: {},
    },
  };

  if (hasBody) {
    preset.body.forEach(b => {
      const bodyRedirects = generateBodyRedirects(b, targetRace);

      meta.DefaultData.Files = R.mergeDeepLeft(
        bodyRedirects,
        meta.DefaultData.Files,
      );
    });
  }

  if (hasFace) {
    const faceRedirects = generateFaceRedirects(preset.asymface, targetRace, true);

    meta.DefaultData.Files = R.mergeDeepLeft(
      faceRedirects,
      meta.DefaultData.Files,
    );
  }

  if (hasAsymface) {
    const asymfaceRedirects = generateFaceRedirects(preset.asymface, targetRace, true);

    meta.DefaultData.Files = R.mergeDeepLeft(
      asymfaceRedirects,
      meta.DefaultData.Files,
    );
  }

  const json = JSON.stringify(meta, null, 2);

  console.info('generated', json);
  return json;
}

ipcMain.handle('modmeta:generate', (_, preset) => generateModMeta(preset));
