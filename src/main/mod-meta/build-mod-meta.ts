import { ipcMain } from 'electron/main';
import * as R from 'ramda';

import { bodyPaths, facePaths } from '../data/game-paths';
import { store } from '../store';

import type { BodyDef, FaceDef, Preset } from '#types/preset.js';

function generateBodyRedirects(bodyPreset: BodyDef, targetRace: string) {
  console.info('generating body redirects');

  const { diffuse, normal, mask, layout } = bodyPreset;
  const baseRace = R.init(targetRace);
  const gender = R.last(targetRace);

  const racesForLayout: Record<string, Record<string, string>>  = bodyPaths[layout];

  const finalRedirects: Record<string, string> = {};

  let redirectsAvailable: Record<string, string>;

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
    finalRedirects[redirectsAvailable.base] = `files\\body\\${layout}_diffuse.tex`;
  }

  if (normal) {
    finalRedirects[redirectsAvailable.norm] = `files\\body\\${layout}_normal.tex`;
  }

  if (mask) {
    finalRedirects[redirectsAvailable.mask] = `files\\body\\${layout}_mask.tex`;
  }

  return finalRedirects;
}

function generateFaceRedirects(facePreset: FaceDef, targetRace: string, asym = false) {
  // asym prefix
  const faceType = asym ? 'asymface' : 'face';

  console.info(`generating ${faceType} redirects`);

  const { diffuse, normal, mask, targets } = facePreset;

  const racesForLayout = asym ? facePaths.asymfaces : facePaths.vanilla;
  const racesKeys = Object.keys(racesForLayout);
  const matching = racesKeys.filter(v => v.startsWith(targetRace));

  const finalRedirects: Record<string, string> = {};

  matching.forEach(v => {
    const matchingRedirects: Record<string, string>[] = racesForLayout[v];

    if (diffuse) {
      matchingRedirects.forEach((redir, index) => {
        if (!targets || targets.includes(index + 1)) {
          finalRedirects[redir.base] = `files\\${faceType}\\diffuse.tex`;
        }
      });
    }

    if (normal) {
      matchingRedirects.forEach((redir, index) => {
        if (!targets || targets.includes(index + 1)) {
          finalRedirects[redir.norm] = `files\\${faceType}\\normal.tex`;
        }
      });
    }

    if (mask) {
      matchingRedirects.forEach((redir, index) => {
        if (!targets || targets.includes(index + 1)) {
          finalRedirects[redir.mask] = `files\\${faceType}\\mask.tex`;
        }
      });
    }
  });

  return finalRedirects;
}

function mergeRedirects(redirects: Record<string, string>, target: Record<string, string>) {
  for (const [ key, value ] of Object.entries(redirects)) {
    target[key] = value;
  }
}

function generateModMeta(preset: Preset) {
  console.info('generating meta.json');

  if (preset.template) {
    console.warn('Preset is template, do not output anything');
    return '';
  }

  const targetRace = preset.target;

  const hasBody = Object.hasOwn(preset, 'body') && R.isNotEmpty(preset.body);
  const hasFace = Object.hasOwn(preset, 'face') && R.is(Object, preset.face) && R.isNotEmpty(preset.face);
  const hasAsymface = Object.hasOwn(preset, 'asymface') && R.is(Object, preset.asymface) && R.isNotEmpty(preset.asymface);

  const meta = {
    FileVersion: 4,
    Name: store.get('generatedModName'),
    Author: 'CatSkin',
    Version: '1.0',
    DefaultData: {
      Files: {},
    },
  };

  if (hasBody) {
    preset.body!.forEach(b => {
      const bodyRedirects = generateBodyRedirects(b, targetRace);
      mergeRedirects(bodyRedirects, meta.DefaultData.Files);
    });
  }

  if (hasFace) {
    const faceRedirects = generateFaceRedirects(preset.face!, targetRace, true);
    mergeRedirects(faceRedirects, meta.DefaultData.Files);
  }

  if (hasAsymface) {
    const asymfaceRedirects = generateFaceRedirects(preset.asymface!, targetRace, true);
    mergeRedirects(asymfaceRedirects, meta.DefaultData.Files);
  }

  const json = JSON.stringify(meta, null, 2);

  console.info('generated', json);
  return json;
}

ipcMain.handle('modmeta:generate', (_, preset) => generateModMeta(preset));
