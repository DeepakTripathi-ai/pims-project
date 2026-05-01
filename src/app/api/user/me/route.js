import { db } from "../../../../db";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode("mySecretKey");

export async function GET() {
  try {
    const cookieStore = await cookies(); // 🔥 FIX
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });
    }

    const verified = await jwtVerify(token, SECRET);
    const userId = verified.payload.id;

    const [rows] = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id=?",
      [userId]
    );

    return new Response(JSON.stringify(rows[0]), { status: 200 });

  } catch (err) {
    return new Response(JSON.stringify({ error: "Invalid token" }), { status: 401 });
  }
}