export function capitalize(str: string) {
  const [ first, ...last ] = str.split('');

  return `${first.toLocaleUpperCase()}${last.join('')}`
}
