import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";
const sqlPath = fileURLToPath(new URL("../../../../database/schema.sql", import.meta.url));
const sql = await readFile(sqlPath, "utf8");
try { await pool.query(sql); console.log("Database schema applied."); } finally { await pool.end(); }
