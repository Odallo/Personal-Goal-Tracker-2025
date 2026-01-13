import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, existsSync, mkdirSync } from 'fs';

// Get the directory name in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ensure data directory exists
const dataDir = join(process.cwd(), 'data');
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

const dbPath = join(dataDir, 'goaltrack.db');

// Initialize database with explicit type
const db: Database.Database = new Database(dbPath);

// Enable foreign key constraints
db.pragma('foreign_keys = ON');

// Read and execute schema
const initializeDatabase = (): Database.Database => {
  try {
    const schemaPath = join(__dirname, 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf-8');
    
    // Execute schema in a transaction
    db.exec('BEGIN;');
    try {
      db.exec(schema);
      db.exec('COMMIT;');
      console.log('Database initialized successfully');
      return db;
    } catch (error) {
      db.exec('ROLLBACK;');
      console.error('Error executing schema:', error);
      throw error;
    }
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }
};

// Initialize the database
const database = initializeDatabase() as Database.Database;

// Export with proper type
export { database as db };