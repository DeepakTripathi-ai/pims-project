import { db } from "../../../db";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode("mySecretKey");

// ✅ FIXED getUserId
async function getUserId() {
  const cookieStore = await cookies(); // 🔥 MUST FIX
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const verified = await jwtVerify(token, SECRET);
    return verified.payload.id;
  } catch {
    return null;
  }
}

// 🔹 GET (user ke documents)
export async function GET() {
  const userId = await getUserId();

  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }

  const [rows] = await db.query(
    "SELECT * FROM documents WHERE user_id=? ORDER BY created_at DESC",
    [userId]
  );

  return new Response(JSON.stringify(rows), { status: 200 });
}

// 🔹 POST (upload entry)
export async function POST(req) {
  const userId = await getUserId();

  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }

  const { title, category, file_path } = await req.json();

  await db.query(
    "INSERT INTO documents (user_id, title, category, file_path) VALUES (?, ?, ?, ?)",
    [userId, title, category, file_path]
  );

  return new Response(
    JSON.stringify({ message: "Document added" }),
    { status: 201 }
  );
}