// Creates the tables and copies data/seed.json into them. Runs before every
// build and does nothing once the tables exist, so it never overwrites edits.
const { loadEnvConfig } = require("@next/env");
const { neon } = require("@neondatabase/serverless");
const seed = require("../data/seed.json");

const tables = [
  `CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    position INTEGER NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    image TEXT NOT NULL,
    link TEXT NOT NULL DEFAULT '',
    description TEXT[] NOT NULL DEFAULT '{}',
    skills TEXT[] NOT NULL DEFAULT '{}'
  )`,
  `CREATE TABLE articles (
    id SERIAL PRIMARY KEY,
    position INTEGER NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    image TEXT NOT NULL,
    link TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    position INTEGER NOT NULL,
    title TEXT NOT NULL,
    icon TEXT NOT NULL,
    description TEXT NOT NULL
  )`,
  `CREATE TABLE about_items (
    id SERIAL PRIMARY KEY,
    position INTEGER NOT NULL,
    section TEXT NOT NULL,
    title TEXT NOT NULL,
    stage TEXT NOT NULL DEFAULT '',
    icons TEXT[] NOT NULL DEFAULT '{}'
  )`,
];

const ownTables = ["projects", "articles", "services"];

async function main() {
  loadEnvConfig(process.cwd());
  if (!process.env.DATABASE_URL) {
    console.log("DATABASE_URL is not set, skipping database setup.");
    return;
  }

  const sql = neon(process.env.DATABASE_URL);
  const [{ ready }] = await sql.query(
    "SELECT to_regclass('public.about_items') IS NOT NULL AS ready"
  );
  if (ready) {
    console.log("Database is already set up.");
    return;
  }

  const inserts = Object.entries(seed).flatMap(([type, items]) =>
    items.map((item, index) => {
      const table = ownTables.includes(type) ? type : "about_items";
      const row = { ...item, position: index + 1 };
      if (table === "about_items") row.section = type;
      const columns = Object.keys(row);
      const params = columns.map((_, i) => `$${i + 1}`);
      return sql.query(
        `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${params.join(", ")})`,
        Object.values(row)
      );
    })
  );

  // One transaction: either everything is created or nothing is.
  await sql.transaction([...tables.map((table) => sql.query(table)), ...inserts]);
  console.log(`Database created with ${inserts.length} items.`);
}

main().catch((error) => {
  console.error("Database setup failed:", error);
  process.exit(1);
});
