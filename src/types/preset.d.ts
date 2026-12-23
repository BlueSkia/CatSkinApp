export type TextureKind = 'body' | 'face' | 'asymface';
export type TextureType = 'diffuse' | 'normal' | 'mask';

export type LayerObj =  {
  file: string,
  fileOpts?: string,
  layerOpts?: string,
};

export type Layer = string | LayerObj;

export type TextureKindDef = {
  base: string,
  base_addons?: Layer[],
  base_features?: Layer[],
  decorations?: Layer[],
  overlays?: Layer[],
  post_overlays?: Layer[],
};

export type CommonKindDef = {
  include: string | string[],
  diffuse?: TextureKindDef,
  normal?: TextureKindDef,
  mask?: TextureKindDef,
};

export type BodyDef = CommonKindDef & {
  layout: string,
  glow?: boolean,
};

export type FaceDef = CommonKindDef & {
  targets?: number[],
};

export type Inclusion = {
  file: string,
  includeType: string,
};

export type FullParsedPreset = {
  preset: Preset,
  includes: Inclusion[],
  validation: {
    [key: string]: {
      success: boolean,
      errors: any,
    },
  },
};

export type Preset = {
  name: string,
  target: string,
  template?: boolean,
  body?: BodyDef[],
  face?: FaceDef,
  asymface?: FaceDef,
};
