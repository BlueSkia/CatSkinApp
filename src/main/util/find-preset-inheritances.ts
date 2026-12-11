export function findInheritances(obj: Record<string, any>) {
  const topLevel = ['body', 'face', 'asymface'];
  const secondLevel = ['diffuse', 'normal', 'mask'];

  const objPaths: string[][] = [];

  // Hideous limited algorithm. Want to find something better and more general
  for (const i of topLevel) {
    const child = obj[i];

    if (child) {
      if (
        typeof child.inherit_from === 'string' ||
        Array.isArray(child.inherit_from) && child.inherit_from.length > 0
      ) {
        objPaths.push([i]);
      }

      for (const j of secondLevel) {
        const child = obj[i][j];

        if (child) {
          if (
            typeof child.inherit_from === 'string' ||
            Array.isArray(child.inherit_from) && child.inherit_from.length > 0
          ) {
            objPaths.push([i, j]);
          }
        }
      }
    }
  }

  return objPaths;
}
