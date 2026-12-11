import { PresetSchema } from '../schemas/preset-schema';

export function validatePreset(preset: Record<string, any>) {
  return PresetSchema.safeParse(preset);
}
