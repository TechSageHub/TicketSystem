import mysql from "mysql2/promise";

let pool;

export function getDbPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!pool) {
    pool = mysql.createPool(process.env.DATABASE_URL);
  }

  return pool;
}

export async function query(sql, params = []) {
  const [rows] = await getDbPool().execute(sql, params);
  return rows;
}
