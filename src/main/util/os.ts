import { platform } from 'node:os';

export const isWin = platform() === 'win32';
