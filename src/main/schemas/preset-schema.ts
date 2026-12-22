import * as R from 'ramda';
import z from 'zod';

import { playerRaceIds } from '../data/player';
import { bodyLayoutsByGender } from '../data/body-layouts';

const raceGenderList = Object.keys(playerRaceIds);
const allBodyLayouts = [
  ...bodyLayoutsByGender.f,
  ...bodyLayoutsByGender.m,
];

const sections = [
  'base_addons',
  'base_features',
  'decorations',
  'overlays',
  'post_overlays',
] as const;

const textureLayerSchema = z.xor([
  z.string(),
  z.object({
    file: z.string(),
    fileOpts: z.string().optional(),
    layerOpts: z.string().optional(),
  }),
]);

const sectionsToSchemas = sections.reduce((prev, next) => {
  return {
    ...prev,
    [next]: z.array(textureLayerSchema).optional(),
  };
}, {});

const textureSectionSchema = {
  base: z.string().optional(),
  ...sectionsToSchemas,
};

const textureLayoutSchema = {
  inherit_from: z.xor([
    z.string(),
    z.array(z.string()),
  ]).optional(),
  include: z.xor([
    z.string(),
    z.array(z.string()),
  ]).optional(),
  diffuse: z.object(textureSectionSchema).optional(),
  normal: z.object(textureSectionSchema).optional(),
  mask: z.object(textureSectionSchema).optional(),
};

const textureBodySchema = {
  ...textureLayoutSchema,
  layout: z.string(),
  glow: z.boolean().optional(),
};

const textureFaceSchema = {
  ...textureLayoutSchema,
  targets: z.array(z.int().min(1)).nonempty().optional(),
};

function isMale(data: any) {
  return R.last(data.target) === 'M';
}

function isFemale(data: any) {
  return R.last(data.target) === 'F';
}

// Midlander M has 7 total faces, Midlander F 5, everyone else 4
function checkFaceTargets(
  targetRace: string,
  targetFaces: number[],
) {
  if (targetRace === 'midlanderM') {
    return R.uniq(targetFaces).every(v => v <= 7);
  }
  if (targetRace === 'midlanderM') {
    return R.uniq(targetFaces).every(v => v <= 5);
  }

  return R.uniq(targetFaces).every(v => v <= 4);
}

export const PresetSchema = z.object({
  name: z.string(),
  target: z.enum(raceGenderList).optional(),
  template: z.literal(true).optional(),
  body: z.array(z.object(textureBodySchema)).nonempty().optional(),
  face: z.object(textureFaceSchema).optional(),
  asymface: z.object(textureFaceSchema).optional(),
}).refine(
  data => {
    const { target, face } = data as any;
    if (face && face.targets) {
      const targets = face.targets as number[];
      return checkFaceTargets(target, targets);
    }

    return true;
  }, {
    path: ['face', 'face'],
  }
).refine(
  data => {
    const { target, asymface } = data as any;
    if (asymface && asymface.targets) {
      const targets = asymface.targets as number[];
      return checkFaceTargets(target, targets);
    }

    return true;
  }, {
    path: ['asymface', 'face'],
  }
).refine(
  data => {
    const { body } = data as any;
    if (body?.layout) {
      return allBodyLayouts.includes(body.layout as any);
    }
    return true;
  }, {
    path: ['body', 'layout'],
    error: (iss: any) => {
      return `Body "${iss.input.body.type}" unknown`;
    },
  }
).refine(
  data => {
    const { body } = data as { body: any[] };
    let valid = true;

    if (body) {
      body.reduce((prev, next) => {
        const { layout } = next;

        if (isMale(data)) {
          return prev && bodyLayoutsByGender.m.includes(layout);
        }
        if (isFemale(data)) {
          return prev && bodyLayoutsByGender.f.includes(layout);
        }
      }, true);
    }

    return valid;
  }, {
    path: ['body', 'layout'],
    error: (iss: any) => {
      const { input } = iss;
      let gender = '';
      if (isMale(input)) {
        gender = 'male';
      }

      if (isFemale(input)) {
        gender = 'female';
      }

      return `One of the bodies defined is not available for ${gender}`;
    }
  }
);

export type Preset = z.infer<typeof PresetSchema>;
