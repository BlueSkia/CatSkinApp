import * as path from 'node:path';
import { isWin } from './os';

export function platformPath(dirpath: string) {
  const from = path[isWin ? 'posix' : 'win32'];
  const to = path[isWin ? 'win32' : 'posix'];

  return dirpath.replaceAll(from.sep, to.sep);
}
