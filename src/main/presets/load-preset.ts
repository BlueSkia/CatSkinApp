import { ipcMain } from 'electron/main';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import * as R from 'ramda';
import { parsePreset, type ParsedPreset } from './parse-preset';
import { store } from '../store';
import type { BodyDef, FaceDef, Inclusion } from '#types/preset.js';

type FullInclude = Inclusion & {
  fragment: any,
  includes: Inclusion[],
  validation: Record<string, any>,
};

function zipIncludes(a: Inclusion, b: ParsedPreset | null) {
  if (!b) {
    return null;
  }

  let picked: BodyDef | FaceDef | undefined;

  if (a.includeType === 'face') {
    picked = b.preset.face as FaceDef;
  }

  if (a.includeType === 'asymface') {
    picked = b.preset.asymface as FaceDef;
  }

  if (a.includeType.startsWith('body-')) {
    const body = a.includeType.replace('body-', '');
    picked = b.preset.body?.find(b => b.layout === body) as BodyDef;
  }

  if (picked) {
    return {
      ...a,
      fragment: picked,
      includes: b.includes,
      validation: b.validation,
    };
  }

  return null;
}

async function loadPreset(
  filepath: string,
  recursive = false,
  alreadyLoaded: string[] = [],
): Promise<ParsedPreset | null> {
  // Keep track of which files we've read to avoid infinite loops
  if (alreadyLoaded.includes(filepath)) {
    return null;
  }

  const pathname = path.dirname(filepath);
  try {
    const contents = await fs.readFile(filepath, { encoding: 'utf-8' });
    alreadyLoaded.push(filepath);

    const presetsDir = store.get('presetsDir') as string;
    const relativeName = filepath.replace(presetsDir, '').replace(/^\//, '');
    const parsed: ParsedPreset = parsePreset(contents, relativeName);

    console.info('super parse preset plus');
    console.dir(parsed);

    if (recursive) {
      const { includes } = parsed;
      const includeParsed = await Promise.all(
        includes.map(inc => loadPreset(path.join(pathname, inc.file), recursive, alreadyLoaded))
      );

      const fullIncludes = R.zipWith(zipIncludes, includes, includeParsed).filter(v => Boolean(v)) as FullInclude[];

      console.info('full includes');
      console.dir(fullIncludes);

      const merged = fullIncludes.reduce((prev, next) => {
        if (next.includeType === 'face') {
          prev.preset.face = R.mergeDeepLeft(prev.preset.face!, next.fragment) as FaceDef;
        }

        if (next.includeType === 'asymface') {
          prev.preset.asymface = R.mergeDeepLeft(prev.preset.asymface!, next.fragment) as FaceDef;
        }

        if (next.includeType.startsWith('body-')) {
          const body = next.includeType.replace('body-', '');
          const target = (prev.preset.body as BodyDef[]).findIndex(b => b.layout === body);
          prev.preset.body![target] = R.mergeDeepLeft(prev.preset.body![target], next.fragment) as BodyDef;
        }

        prev.includes = prev.includes.concat(next.includes || []);

        prev.validation = R.mergeDeepLeft(prev.validation, next.validation) as any;

        return prev;
      }, parsed);

      console.info('after merging?');
      console.dir(merged);

      console.info('------');

      return merged;
    }

    return parsed;
  } catch(e) {
    console.error('Something went wrong during loading');
    console.error(e);
  }

  return null;
}

ipcMain.handle('preset:load', (_, filepath) => loadPreset(filepath));
ipcMain.handle('preset:load-recursive', (_, filepath) => loadPreset(filepath, true));
