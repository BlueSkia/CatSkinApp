import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { isWin } from './os';

import type {
  ExecFileOptionsWithBufferEncoding,
  ExecFileOptionsWithStringEncoding,
} from 'node:child_process';

type ExecFileOpts = ExecFileOptionsWithBufferEncoding |
                    ExecFileOptionsWithStringEncoding;

export function runCommand(
  cmd: string,
  args: string[] = [],
  opts: ExecFileOpts = {},
) {
  return promisify(execFile)(cmd, args, opts);
}

export function runWineCommand(
  cmd: string,
  args: string[] = [],
  opts: ExecFileOpts = {},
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
