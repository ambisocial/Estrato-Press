import Database from "better-sqlite3";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

export interface Post {
  id: number;
  title: string;
  author: string;
  body: string;
  created_at: string;
}

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (db) return db;

  const dataDir = path.join(process.cwd(), "data");
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }

  db = new Database(path.join(dataDir, "estrato.db"));
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const count = db.prepare("SELECT COUNT(*) AS n FROM posts").get() as {
    n: number;
  };
  if (count.n === 0) {
    seed(db);
  }

  return db;
}

function seed(database: Database.Database): void {
  const insert = database.prepare(
    "INSERT INTO posts (title, author, body) VALUES (?, ?, ?)",
  );
  insert.run(
    "Welcome to Estrato-Press",
    "Editorial Team",
    "Estrato-Press is a lightweight publishing platform for stories that deserve a clean, layered stage. Draft a post below to see it appear instantly.",
  );
  insert.run(
    "Writing in layers",
    "A. Rivera",
    "Great publishing is about structure — headlines, bylines, and body copy stacked with intent. Estrato keeps that structure front and center.",
  );
}

export function listPosts(): Post[] {
  return getDb()
    .prepare("SELECT * FROM posts ORDER BY id DESC")
    .all() as Post[];
}

export function createPost(input: {
  title: string;
  author: string;
  body: string;
}): Post {
  const result = getDb()
    .prepare("INSERT INTO posts (title, author, body) VALUES (?, ?, ?)")
    .run(input.title, input.author, input.body);
  return getDb()
    .prepare("SELECT * FROM posts WHERE id = ?")
    .get(result.lastInsertRowid) as Post;
}
