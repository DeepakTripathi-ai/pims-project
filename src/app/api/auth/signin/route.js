import { db } from "../../../../db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (rows.length === 0) {
      return new Response(
        JSON.stringify({ error: "User not found" }),
        { status: 404 }
      );
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return new Response(
        JSON.stringify({ error: "Invalid password" }),
        { status: 401 }
      );
    }

    // 🔐 Create JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      "mySecretKey",
      { expiresIn: "7d" }
    );

    // 🍪 FIXED COOKIE SET
    const cookieStore = await cookies(); // 🔥 MUST
    cookieStore.set("token", token, {
      httpOnly: true,
      path: "/",
    });

    return new Response(
      JSON.stringify({ message: "Login success" }),
      { status: 200 }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Login failed" }),
      { status: 500 }
    );
  }
}