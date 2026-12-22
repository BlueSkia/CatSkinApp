import * as R from 'ramda';
import type { FaceDef, BodyDef } from '#types/preset.js';

function makeInclusion(includeType: string) {
  return (file: string) => ({
    file,
    includeType,
  });
}

export function getIncludes(p: Record<string, any>) {
  const { include } = p;

  if (R.is(String, include)) {
    return [include];
  }

  if (Array.isArray(include)) {
    return include;
  }

  return [];
}

export function getFaceIncludes(p: FaceDef) {
  return getIncludes(p).map(makeInclusion('face'));
}

export function getAsymfaceIncludes(p: FaceDef) {
  return getIncludes(p).map(makeInclusion('asymface'));
}

export function getBodyIncludes(p: BodyDef[]) {
  return R.flatten(
    p.map(
      q => getIncludes(q).map(makeInclusion(`body-${q.layout}`))
    )
  );
}
