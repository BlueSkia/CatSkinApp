import type { Preset } from "#types/preset.js";

export function getPresetFeatures(preset: Preset) {
  const keys = Object.keys(preset);

  const result = {
    // What does the preset include
    hasBody: false,
    hasFace: false,
    hasAsymface: false,

    // Any kind of face
    hasAnyFace: false,

    // What bodies
    bodies: new Set(),
  };

  if (keys.includes('body')) {
    result.hasBody = true;

    const bodyDefs = preset.body || [];
    for (const def of bodyDefs) {
      result.bodies.add(def.layout);
    }
  }

  if (keys.includes('face')) {
    result.hasFace = true;
    result.hasAnyFace = true;
  }

  if (keys.includes('asymface')) {
    result.hasAsymface = true;
    result.hasAnyFace = true;
  }

  return result;
}
