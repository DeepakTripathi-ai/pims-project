import { db } from "../../../../db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    // 🔹 Validation
    if (!name || !email || !password) {
      return new Response(
        JSON.stringify({ error: "All fields required" }),
        { status: 400 }
      );
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔹 Insert user
    await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    return new Response(
      JSON.stringify({ message: "User created successfully" }),
      { status: 201 }
    );

  } catch (err) {
    // 🔥 Better error handling
    if (err.code === "ER_DUP_ENTRY") {
      return new Response(
        JSON.stringify({ error: "Email already exists" }),
        { status: 409 }
      );
    }

    return new Response(
      JSON.stringify({ error: "Signup failed" }),
      { status: 500 }
    );
  }
}