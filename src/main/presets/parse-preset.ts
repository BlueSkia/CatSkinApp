import { parse } from 'smol-toml';

import {
  findInheritances,
  getBodyIncludes,
  getFaceIncludes,
  getAsymfaceIncludes,
} from '../util/find-preset-inheritances';
import { validatePreset } from './validate-preset';

import type { Preset } from '../schemas/preset-schema';

type Inclusion = {
  file: string,
  includeType: string,
};

export function parsePreset(contents: string, presetPath: string) {
  const parsed = parse(contents) as Preset;

  console.info('in parsePreset');
  console.dir(parsed);

  console.info(`Validating preset ${presetPath}`);
  let vResult = validatePreset(parsed);
  console.info(vResult);

  // Find included files
  const includes: Inclusion[] = [];

  if (Array.isArray(parsed.body)) {
    getBodyIncludes(parsed.body).forEach(v => includes.push(v));
  }

  if (parsed.face?.include) {
    getFaceIncludes(parsed.face).forEach(v => includes.push(v));
  }

  if (parsed.asymface?.include) {
    getAsymfaceIncludes(parsed.asymface).forEach(v => includes.push(v));
  }

  return {
    preset: parsed,
    inheritances: findInheritances(parsed),
    includes,
    validation: {
      [presetPath]: {
        success: vResult.success,
        errors: vResult.error?.issues ?? null,
      },
    },
  };
}

export type ParsedPreset = ReturnType<typeof parsePreset>;
