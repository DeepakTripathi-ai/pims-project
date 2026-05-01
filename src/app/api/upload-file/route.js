import fs from "fs";
import path from "path";

export async function POST(req) {
  const data = await req.formData();
  const file = data.get("file");

  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = Date.now() + "-" + file.name;

  const filePath = path.join(process.cwd(), "public/uploads", filename);

  fs.writeFileSync(filePath, buffer);

  return new Response(JSON.stringify({
    path: `/uploads/${filename}`
  }), { status: 200 });
}