/**
 * Returns which flags are present in the given bitfield
 * @param n - The bitfield
 * @param flagEnum - Object that maps bitmasks to identifiers
 */
export function parseFlags(n: number, flagEnum: Record<string | number, string | number>) {
  const numberKeys = Object.keys(flagEnum).map(Number).filter(v => v);

  return numberKeys
    .filter(v => v & n)
    .map(v => flagEnum[v as keyof typeof flagEnum]);
}
