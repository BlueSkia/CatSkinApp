/**
 * Returns the magic number (the first four bytes) of an ArrayBuffer as an array of byte values, or a string
 * @param fileContents - The file
 * @param asString - Return the magic number as a string
 */
export function getMagic(fileContents: ArrayBuffer, asString = false) {
  const bytes = new Uint8Array(fileContents.slice(0, 4));

  if (asString) {
    const decoder = new TextDecoder();
    return decoder.decode(bytes);
  }

  return Array.from(bytes);
}
