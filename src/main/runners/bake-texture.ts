import * as path from 'node:path';
import * as R from 'ramda';
import { store } from '../store';
import { platformPath } from '../util/platform-path';
import { runCommand } from '../util/run-command';

import type { LayerObj } from '#types/preset.js';
import type { BodySpec, FaceSpec, TextureSpec } from '../presets/preset-stacks';
import { getTempModPath } from '../util/temp-path';

const assetsDir = store.get('assetsDir');

function resolveFilePath(file: string, kind: string, type: string) {
  return path.resolve(assetsDir, kind, type, platformPath(file));
}

function layerToArgs(layer: LayerObj) {
  const { fileOpts, layerOpts } = layer;

  return [
    '(', layer.file,
    ...(fileOpts?.split(' ') || []),
    ')',
    ...(layerOpts?.split(' ') || []),
  ].filter(v => Boolean(v));
}

function createMagickArgs(spec: TextureSpec) {
  console.info('generating magick arguments');

  let outfile = '';

  const { kind: textureKind, type: textureType } = spec;

  if (textureKind === 'body') {
    const { type, layout } = spec as BodySpec;
    outfile = path.join(getTempModPath(), 'files', 'body', `${layout}_${type}.png`);
  } else {
    const { type, kind } = spec as FaceSpec;
    outfile = path.join(getTempModPath(), 'files', kind, `${type}.png`);
  }

  // Reapply base alpha for normals if face, or if body glow
  const shouldReapplyAlpha = textureType === 'normal' &&
    (['face', 'asymface'].includes(textureKind) || (textureKind === 'body' && spec.glow))

  const stack: LayerObj[] = structuredClone(spec.layers).map(l => ({
    ...l,
    file: resolveFilePath(l.file, textureKind, textureType),
  }));
  const layers: string[] = [];

  if (shouldReapplyAlpha) {
    stack[0].fileOpts = '-gravity Center -alpha off';
    stack[0].layerOpts = '';

    layers.push(...layerToArgs(stack[0]));

    stack.push({
      file: stack[0].file,
      fileOpts: '-gravity Center -compose copy-alpha',
      layerOpts: '-composite',
    })
  } else {
    layers.push(stack[0].file);
  }

  R.tail(stack).forEach(layer => {
    let { layerOpts } = layer;

    if (layerOpts) {
      // Ensure that there's a `-composite` switch
      if (!layerOpts.endsWith('-composite')) {
        layerOpts = `${layerOpts} -composite`;
      }
    } else {
      layerOpts = '-compose over -composite';
    }

    const normalizedLayer = {
      ...layer,
      layerOpts,
    };
    layers.push(...layerToArgs(normalizedLayer));
  });

  return {
    layers,
    outfile,
  };
}

export async function bakeTexture(spec: TextureSpec) {
  console.info('baking texture');
  const magickArgs = createMagickArgs(spec);

  const args = [
    ...magickArgs.layers,
    '-strip', '-define', 'png:compression-level=0',
    magickArgs.outfile,
  ];

  console.info('args');
  console.info(args.join(' '));

  try {
    const out = await runCommand('magick', args);
    console.info(out.stdout);
  } catch(error) {
    console.error(error);
    throw {
      success: false,
      message: 'something went wrong with magick',
      error,
    }
  }

  return {
    success: true,
    path: magickArgs.outfile,
  };
}
