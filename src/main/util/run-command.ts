import { execFile } from 'node:child_process';
import { platform } from 'node:os';
import { promisify } from 'node:util';

import type {
  ExecFileOptionsWithBufferEncoding,
  ExecFileOptionsWithStringEncoding,
} from 'node:child_process';

const isWin = platform() === 'win32';

export function runCommand(
  cmd: string,
  args: string[] = [],
  opts: ExecFileOptionsWithBufferEncoding | ExecFileOptionsWithStringEncoding = {},
) {
  return promisify(execFile)(cmd, args, opts);
}

export function runWineCommand(
  cmd: string,
  args: string[] = [],
  opts: ExecFileOptionsWithBufferEncoding | ExecFileOptionsWithStringEncoding = {},
) {
  if (!isWin) {
    return runCommand('wine', [cmd, ...args], {
      ...opts,
      env: {
        ...opts.env,
        WINEDEBUG: '-all',
        WINEDLLOVERRIDES: 'mscoree=d;mshtml=d;explorer.exe=d',
      },
    });
  }

  return runCommand(cmd, args, opts);
}
