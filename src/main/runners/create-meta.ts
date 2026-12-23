import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { getTempModPath } from '../util/temp-path';

export async function createMeta(contents: any) {
  const target = path.join(
    getTempModPath(),
    'meta.json',
  );

  try {
    await fs.writeFile(
      target,
      contents,
      { encoding: 'utf-8', mode: 0o644 }
    );
  } catch (error) {
    return {
      success: false,
      message: `couldn't write meta.json file`,
      error,
    };
  }

  return {
    success: true,
    path: target,
  };
}
