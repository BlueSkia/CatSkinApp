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

export function getIncludes(p: Record<string, any>) {
  if (typeof p.include === 'string') {
    return [p.include];
  }

  return p.include as string[];
}

export function getFaceIncludes(p: Record<string, any>) {
  const includes = getIncludes(p);

  if (includes) {
    return includes.map(file => ({
      file,
      includeType: 'face',
    }));
  }

  return [];
}

export function getAsymfaceIncludes(p: Record<string, any>) {
  const includes = getIncludes(p);

  if (includes) {
    return includes.map(file => ({
      file,
      includeType: 'asymface',
    }));
  }

  return [];
}

export function getBodyIncludes(p: Record<string, any>[]) {
  return p.map(q => {
    const includes = getIncludes(q);

    if (includes) {
      return includes.map(file => ({
        file,
        includeType: `body-${q.layout}`,
      }));
    }

    return [];
  }).flatMap(v => v);
}
