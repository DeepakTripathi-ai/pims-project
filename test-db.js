import { db } from "./src/db.js";

async function testDB() {
  try {
    const [rows] = await db.query("SELECT 1");
    console.log("✅ DB Connected:", rows);
  } catch (err) {
    console.error("❌ DB Error:", err);
  }
}

testDB();