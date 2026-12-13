import { ipcMain } from 'electron/main';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import * as R from 'ramda';
import { parsePreset, type ParsedPreset } from './parse-preset';
import { store } from '../store';

async function loadPreset(filepath: string, alreadyLoaded: string[] = []) {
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

    const { inheritances, preset, validation } = parsed;

    for (const objPath of inheritances) {
      let inheritancePaths = R.path([...objPath, 'inherit_from'], preset) as string | string[];
      if (typeof inheritancePaths === 'string') {
        inheritancePaths = [ inheritancePaths ];
      }

      const inheritedParsed = await Promise.all(
        inheritancePaths.map(f => loadPreset(path.join(pathname, f), alreadyLoaded))
      );

      const allMerged = inheritedParsed.reduce((prev, next) => {
        if (next) {
          return R.mergeDeepLeft(prev, R.omit(['template'], next.preset));
        }

        return prev;
      }, preset);

      const mergedValidations = inheritedParsed.reduce((prev, next) => {
        if (next) {
          return {
            ...prev,
            ...next.validation,
          }
        }

        return prev;
      }, validation);

      parsed.preset = allMerged;
      parsed.validation = mergedValidations;
    }

    return parsed;
  } catch(e) {
    console.error('Something went wrong during loading');
    console.error(e);
  }

  return null;
}

ipcMain.handle('preset:load', (_, filepath) => loadPreset(filepath));
