import * as R from 'ramda';

import { LAYER_GROUPS, TEXTURE_TYPES } from '../data/constants';

import type { Preset, TextureType, LayerObj } from '#types/preset.js';

export type CommonTextureSpec = {
  type: TextureType,
  layers: LayerObj[],
};

export type BodySpec = CommonTextureSpec & {
  kind: 'body',
  layout: string,
  glow: boolean,
};

export type FaceSpec = CommonTextureSpec & {
  kind: 'face' | 'asymface',
};

export type TextureSpec = BodySpec | FaceSpec;

function singleFilenameToLayer(filename: string): LayerObj {
  return {
    file: filename,
    fileOpts: '',
    layerOpts: '',
  };
}

export function generateStacks(preset: Preset) {
  const hasBody = Boolean(preset.body) &&
    R.is(Array, preset.body) &&
    preset.body.every(b => R.is(Object, b) && R.isNotEmpty(b));
  const hasFace = R.is(Object, preset.face) && R.isNotEmpty(preset.face);
  const hasAsymface = R.is(Object, preset.asymface) && R.isNotEmpty(preset.asymface);

  const stacks: TextureSpec[] = [];

  if (hasBody) {
    const bodies = preset.body!;

    bodies.forEach(body => {
      const { layout, glow = false } = body;

      TEXTURE_TYPES.forEach(type => {
        const typeDef = body[type]!;
        const layers = [
          singleFilenameToLayer(typeDef.base),
        ];

        LAYER_GROUPS.forEach(group => {
          const mapped = (typeDef[group] || []).map(v => {
            return R.is(String, v) ? singleFilenameToLayer(v) : v;
          });

          layers.push(...mapped);
        });

        stacks.push({
          kind: 'body',
          layout,
          glow,
          type,
          layers,
        });
      });
    });
  }

  if (hasFace) {
    const { face } = preset;

    TEXTURE_TYPES.forEach(type => {
      const typeDef = face![type]!;
      const layers = [
        singleFilenameToLayer(typeDef.base),
      ];

      LAYER_GROUPS.forEach(group => {
        const mapped = (typeDef[group] || []).map(v => {
          return R.is(String, v) ? singleFilenameToLayer(v) : v;
        });

        layers.push(...mapped);
      });

      stacks.push({
        kind: 'face',
        type,
        layers,
      });
    });
  }

  if (hasAsymface) {
    const { asymface } = preset;

    TEXTURE_TYPES.forEach(type => {
      const typeDef = asymface![type]!;
      const layers = [
        singleFilenameToLayer(typeDef.base),
      ];

      LAYER_GROUPS.forEach(group => {
        const mapped = (typeDef[group] || []).map(v => {
          return R.is(String, v) ? singleFilenameToLayer(v) : v;
        });

        layers.push(...mapped);
      });

      stacks.push({
        kind: 'asymface',
        type,
        layers,
      });
    });
  }

  return stacks;
}
