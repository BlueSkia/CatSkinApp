import { bodyPaths } from './game-paths';

type AvailableBody = keyof typeof bodyPaths;

export const bodyLayoutsByGender = {
  m: [
    'vanilla',
    'tbse',
    'tbse_vanilla',
  ] satisfies AvailableBody[],
  f: [
    'vanilla',
    'bibo',
    'tre_trans',
    'gen3',
    'bibo_gen3',
    'eve',
    'eve_vanilla',
    'eve_bibo',
  ] satisfies AvailableBody[],
} as const;
