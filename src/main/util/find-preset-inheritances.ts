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
