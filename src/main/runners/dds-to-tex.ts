import * as fs from 'node:fs/promises';

import { ddsToTex as ddsToTexConv } from '../lib/dds-to-tex/convert/dds-to-tex';

export async function ddsToTex(ddsFile: string) {
  const targetFile = ddsFile.replace(/\.dds$/, '.tex');

  const file = await fs.readFile(ddsFile);
  const { data: texData } = await ddsToTexConv(file.buffer);

  try {
    await fs.writeFile(
      targetFile,
      texData,
      { mode: 0o644 },
    );

    // No longer needed
    await fs.rm(ddsFile);
  } catch (error) {
    return {
      success: false,
      message: 'something went wrong with ddsToTex',
      error,
    };
  }

  return {
    success: true,
    path: targetFile,
  };
}
