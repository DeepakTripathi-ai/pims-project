import { db } from "../../../../db";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import bcrypt from "bcryptjs";

const SECRET = new TextEncoder().encode("mySecretKey");

export async function PUT(req) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return new Response(
        JSON.stringify({ error: "Not authenticated" }),
        { status: 401 }
      );
    }

    const verified = await jwtVerify(token, SECRET);
    const userId = verified.payload.id;

    // ❌ profileImage हटाया
    const { name, email, oldPassword, newPassword } = await req.json();

    // 🔍 current user data
    const [rows] = await db.query(
      "SELECT password FROM users WHERE id=?",
      [userId]
    );

    const user = rows[0];

    // 🔐 CASE 1: password change
    if (newPassword && newPassword.trim() !== "") {
      if (!oldPassword) {
        return new Response(
          JSON.stringify({ error: "Old password required ❌" }),
          { status: 400 }
        );
      }

      const isMatch = await bcrypt.compare(oldPassword, user.password);

      if (!isMatch) {
        return new Response(
          JSON.stringify({ error: "Old password wrong ❌" }),
          { status: 401 }
        );
      }

      const hashed = await bcrypt.hash(newPassword, 10);

      await db.query(
        "UPDATE users SET name=?, email=?, password=? WHERE id=?",
        [name, email, hashed, userId]
      );
    } 
    // 🔓 CASE 2: no password change
    else {
      await db.query(
        "UPDATE users SET name=?, email=? WHERE id=?",
        [name, email, userId]
      );
    }

    return new Response(
      JSON.stringify({ message: "Updated successfully ✅" }),
      { status: 200 }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Update failed ❌" }),
      { status: 500 }
    );
  }
}