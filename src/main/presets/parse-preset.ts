import { parse } from 'smol-toml';

import { findInheritances } from '../util/find-preset-inheritances';
import { validatePreset } from './validate-preset';

import type { Preset } from '../schemas/preset-schema';

export function parsePreset(contents: string, presetPath: string) {
  const parsed = parse(contents);

  console.info('parsed');
  console.dir(parsed);

  console.info(`Validating preset ${presetPath}`);
  let vResult = validatePreset(parsed);

  return {
    preset: parsed as Preset,
    inheritances: findInheritances(parsed),
    validation: {
      [presetPath]: {
        success: vResult.success,
        errors: vResult.error?.issues ?? null,
      },
    },
  };
}

export type ParsedPreset = ReturnType<typeof parsePreset>;
