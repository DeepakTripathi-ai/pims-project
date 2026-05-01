import { cookies } from "next/headers";

export async function POST() {
  try {
    const cookieStore = await cookies();

    // 🔥 Cookie ko force delete
    cookieStore.set("token", "", {
      httpOnly: true,
      secure: true,          // 🔐 production ke liye
      sameSite: "strict",    // 🔐 CSRF protection
      expires: new Date(0),  // ❌ expire immediately
      path: "/",
    });

    return new Response(
      JSON.stringify({ message: "Logged out successfully" }),
      { status: 200 }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Logout failed" }),
      { status: 500 }
    );
  }
}