import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { env } from 'node:process';
import { runWineCommand } from '../util/run-command';

export async function pngToDDS(pngFile: string) {
  const exists = (await fs.stat(pngFile)).isFile();
  const targetFile = pngFile.replace(/\.png$/, '.dds');

  if (!exists) {
    throw `File ${pngFile} is missing, can't convert!`;
  }

  // Clear any existing files just in case
  try {
    await fs.rm(targetFile);
  } catch (e) {}

  const targetDir = path.dirname(pngFile);

  try {
    // Hardcoded path to texconv for now. Works on my machine™
    await runWineCommand(
      '~/.local/bin/texconv.exe'.replace('~', env.HOME!),
      [
        '--format', 'B8G8R8A8_UNORM',
        '--file-type', 'dds',
        '--srgb-in', '--srgb-out',
        '-o', targetDir,
        '--', pngFile,
      ],
    );

    // Remove the png file since we don't need it anymore
    fs.rm(pngFile);
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'something went wrong with texconv',
      error,
    };
  }

  return {
    success: true,
    path: targetFile,
  };
}
