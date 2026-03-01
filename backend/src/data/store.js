import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const dataPath = resolve('src/data/sample-data.json');

if (!existsSync(dataPath)) {
  mkdirSync(dirname(dataPath), { recursive: true });
  writeFileSync(dataPath, JSON.stringify({ users: [], profiles: [], photos: [], treatments: [] }, null, 2));
}

const seed = JSON.parse(readFileSync(dataPath, 'utf-8'));

export const db = {
  users: [...seed.users],
  profiles: [...seed.profiles],
  photos: [...seed.photos],
  treatments: [...seed.treatments]
};
