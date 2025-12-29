import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema';

const expo = openDatabaseSync('mobilestack.db');

export const db = drizzle(expo, { schema });

export async function runMigrations() {
  expo.execSync(`
    CREATE TABLE IF NOT EXISTS food_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      calories REAL NOT NULL,
      image_uri TEXT,
      created_at INTEGER NOT NULL DEFAULT (unixepoch())
    );
  `);
}

export * from './schema';

