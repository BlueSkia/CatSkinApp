import { bodyPaths } from './game-paths';

type AvailableBody = keyof typeof bodyPaths;

export const bodyLayoutsByGender = {
  m: [
    'vanilla',
    'tbse',
    'tbseVanilla',
  ] satisfies AvailableBody[],
  f: [
    'vanilla',
    'bibo',
    'treTrans',
    'gen3',
    'biboGen3',
    'eve',
    'eveVanilla',
    'eveBibo',
  ] satisfies AvailableBody[],
} as const;
