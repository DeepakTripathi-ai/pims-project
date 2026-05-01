import { db } from "../../../../db";

// 🔹 DELETE document
export async function DELETE(req, context) {
  const params = await context.params; // 🔥 FIX

  await db.query("DELETE FROM documents WHERE id=?", [params.id]);

  return new Response(
    JSON.stringify({ message: "Deleted" }),
    { status: 200 }
  );
}