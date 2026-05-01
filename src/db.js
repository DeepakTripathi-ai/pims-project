import mysql from "mysql2/promise";

// 🔥 Connection Pool (Fast & Optimized)
export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "deepak",
  database: "pims",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
