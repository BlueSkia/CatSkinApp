import { getMagic } from './utils/magic';

/**
 * Returns whether the given file is a DDS image, based off of its magic number
 *
 * @param file - File object to test
 */
export async function isDds(file: File): Promise<boolean> {
  const contents = await (file.slice(0, 4)).arrayBuffer();
  return getMagic(contents, true) === 'DDS ';
}

/**
 * Returns whether the given file is a TEX image
 *
 * **NOTE**: Very brittle. Based solely off of file extension
 * @param file - File object to test
 */
export async function isTex(file: File): Promise<boolean> {
  const { name } = file;
  const ext = name.match(/\.\w+$/);

  return Promise.resolve(Array.isArray(ext) && ext[0].toLocaleLowerCase() === '.tex');
}
