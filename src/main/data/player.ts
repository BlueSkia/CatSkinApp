export const playerRaces = [
  'hyur',
  'elezen',
  'miqote',
  'roegadyn',
  'lalafell',
  'aura',
  'hrothgar',
  'viera',
] as const;

export const playerSubraces = {
  'hyur': ['midlander', 'highlander'],
  'elezen': ['wildwood', 'duskwight'],
  'miqote': ['keeper', 'seeker'],
  'roegadyn': ['seawolf', 'hellsguard'],
  'lalafell': ['plainsfolk', 'dunesfolk'],
  'aura': ['raen', 'xaela'],
  'hrothgar': ['lost', 'hellion'],
  'viera': ['rava', 'veena'],
} as const;

export const allSubraces = Object.values(playerSubraces).flatMap(v => v);

export const playerRaceIds = {
  midlanderM: 101,
  midlanderF: 201,
  highlanderM: 301,
  highlanderF: 401,
  elezenM: 501,
  elezenF: 601,
  miqoteM: 701,
  miqoteF: 801,
  roegadynM: 901,
  roegadynF: 1001,
  lalafellM: 1101,
  lalafellF: 1201,
  // auraM: 1301,
  // auraF: 1401,
  raenM: 1301,
  raenF: 1401,
  xaelaM: 1301,
  xaelaF: 1401,
  hrothgarM: 1501,
  hrothgarF: 1601,
  vieraM: 1701,
  vieraF: 1801,
} as const;

export function getRaceIdsByGender(gender: 'm' | 'f') {
  const entries = Object.entries(playerRaceIds).filter(([k]) => k.endsWith(gender.toUpperCase()));
  return Object.fromEntries(entries);
}

export function getRacesByGender(gender: 'm' | 'f') {
  const entries = Object.entries(playerRaceIds).filter(([k]) => k.endsWith(gender.toUpperCase()));
  const swapped = entries.map(([k, v]) => [v, k]);
  return Object.fromEntries(swapped);
}
