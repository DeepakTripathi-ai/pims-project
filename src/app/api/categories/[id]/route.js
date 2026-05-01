import { db } from "../../../../db";

// 🔴 DELETE CATEGORY
export async function DELETE(req, context) {
  try {
    const { params } = context;
    const { id } = await params; // ✅ FIX

    const [cat] = await db.query(
      "SELECT name FROM categories WHERE id=?",
      [id]
    );

    if (cat.length === 0) {
      return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
    }

    const categoryName = cat[0].name;

    // 🔥 documents → Uncategorized
    await db.query(
      "UPDATE documents SET category=? WHERE category=?",
      ["Uncategorized", categoryName]
    );

    await db.query(
      "DELETE FROM categories WHERE id=?",
      [id]
    );

    return new Response(
      JSON.stringify({ message: "Deleted safely" }),
      { status: 200 }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Delete failed" }),
      { status: 500 }
    );
  }
}


// 🟡 UPDATE CATEGORY
export async function PUT(req, context) {
  try {
    const { params } = context;
    const { id } = await params; // ✅ FIX

    const { name } = await req.json();

    if (!name) {
      return new Response(
        JSON.stringify({ error: "Name required" }),
        { status: 400 }
      );
    }

    // 🔥 old name
    const [old] = await db.query(
      "SELECT name FROM categories WHERE id=?",
      [id]
    );

    if (old.length === 0) {
      return new Response(
        JSON.stringify({ error: "Not found" }),
        { status: 404 }
      );
    }

    const oldName = old[0].name;

    // 🔥 documents update
    await db.query(
      "UPDATE documents SET category=? WHERE category=?",
      [name, oldName]
    );

    // 🔥 category update
    await db.query(
      "UPDATE categories SET name=? WHERE id=?",
      [name, id]
    );

    return new Response(
      JSON.stringify({ message: "Updated successfully" }),
      { status: 200 }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Update failed" }),
      { status: 500 }
    );
  }
}