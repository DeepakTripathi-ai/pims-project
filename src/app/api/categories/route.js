import { db } from "../../../db";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode("mySecretKey");

// 🔹 GET (user ke categories)
export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401 }
      );
    }

    const verified = await jwtVerify(token, SECRET);
    const userId = verified.payload.id;

    const [rows] = await db.query(
      "SELECT id, name FROM categories WHERE user_id=? ORDER BY id DESC",
      [userId]
    );

    return new Response(JSON.stringify(rows), { status: 200 });

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch categories" }),
      { status: 500 }
    );
  }
}


// 🔹 POST (add category)
export async function POST(req) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401 }
      );
    }

    const verified = await jwtVerify(token, SECRET);
    const userId = verified.payload.id;

    let { name } = await req.json();

    // 🔥 clean input
    name = name?.trim();

    if (!name) {
      return new Response(
        JSON.stringify({ error: "Name required" }),
        { status: 400 }
      );
    }

    // 🔥 duplicate check
    const [existing] = await db.query(
      "SELECT id FROM categories WHERE name=? AND user_id=?",
      [name, userId]
    );

    if (existing.length > 0) {
      return new Response(
        JSON.stringify({ error: "Category already exists" }),
        { status: 400 }
      );
    }

    await db.query(
      "INSERT INTO categories (name, user_id) VALUES (?, ?)",
      [name, userId]
    );

    return new Response(
      JSON.stringify({ message: "Category added successfully" }),
      { status: 201 }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to add category" }),
      { status: 500 }
    );
  }
}