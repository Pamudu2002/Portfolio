// Server-only: reads and writes content in the Neon database.
import { neon } from "@neondatabase/serverless";
import { contentTypes } from "./contentTypes";
import seed from "../data/seed.json";

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

const query = (text, params) => neon(process.env.DATABASE_URL).query(text, params);

// Table and column names below come from contentTypes, never from the request.
const isAbout = (type) => contentTypes[type].table === "about_items";

export async function getContent(type) {
  // Until a database is connected, show the content the site shipped with.
  if (!hasDatabase()) {
    return seed[type].map((item, index) => ({ id: index + 1, ...item }));
  }
  const { table, fields } = contentTypes[type];
  const columns = fields.map((field) => field.name).join(", ");
  return query(
    `SELECT id, ${columns} FROM ${table}
     ${isAbout(type) ? "WHERE section = $1" : ""}
     ORDER BY position, id`,
    isAbout(type) ? [type] : []
  );
}

// New items go to the top of their list.
export async function createItem(type, values) {
  const { table } = contentTypes[type];
  const row = isAbout(type) ? { ...values, section: type } : values;
  const columns = Object.keys(row);
  await query(
    `INSERT INTO ${table} (${columns.join(", ")}, position)
     VALUES (${columns.map((_, i) => `$${i + 1}`).join(", ")},
             (SELECT COALESCE(MIN(position), 0) - 1 FROM ${table}))`,
    Object.values(row)
  );
}

export async function updateItem(type, id, values) {
  const columns = Object.keys(values);
  const rows = await query(
    `UPDATE ${contentTypes[type].table}
     SET ${columns.map((column, i) => `${column} = $${i + 2}`).join(", ")}
     WHERE id = $1 RETURNING id`,
    [id, ...Object.values(values)]
  );
  return rows.length > 0;
}

export async function deleteItem(type, id) {
  await query(`DELETE FROM ${contentTypes[type].table} WHERE id = $1`, [id]);
}

export async function reorderItems(type, ids) {
  await query(
    `UPDATE ${contentTypes[type].table} AS t SET position = o.position
     FROM unnest($1::int[]) WITH ORDINALITY AS o(id, position)
     WHERE t.id = o.id`,
    [ids]
  );
}
