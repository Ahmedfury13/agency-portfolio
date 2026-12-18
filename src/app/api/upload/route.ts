import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";
import { randomUUID } from "crypto";

const IMAGE_TYPES: Record<string, string> = {
  "image/avif": "avif",
  "image/gif": "gif",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(req: Request) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (!(file instanceof File)) return NextResponse.json({ error: "Invalid file" }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Max 5MB" }, { status: 400 });
  const extension = IMAGE_TYPES[file.type];
  if (!extension) return NextResponse.json({ error: "Use a JPEG, PNG, WebP, GIF, or AVIF image." }, { status: 400 });

  const resource = form.get("resource");
  const bucket = resource === "portfolio"
    ? "portfolio-images"
    : resource === "testimonials"
      ? "testimonial-images"
      : null;
  if (!bucket) {
    return NextResponse.json({ error: "Unsupported image upload destination." }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: "Image storage is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on the server." },
      { status: 503 },
    );
  }

  const objectPath = `${randomUUID()}.${extension}`;
  let uploadResponse: Response;
  try {
    uploadResponse = await fetch(
      `${supabaseUrl}/storage/v1/object/${bucket}/${objectPath}`,
      {
        method: "POST",
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": file.type,
        },
        body: Buffer.from(await file.arrayBuffer()),
        cache: "no-store",
      },
    );
  } catch (error) {
    console.error("Supabase Storage request failed", error);
    return NextResponse.json({ error: "Could not reach Supabase Storage. Check the server configuration and try again." }, { status: 502 });
  }

  if (!uploadResponse.ok) {
    console.error(`Supabase Storage upload failed with status ${uploadResponse.status}`);
    const error = uploadResponse.status === 404
      ? `Storage bucket "${bucket}" was not found. Create it in Supabase Storage and make it public.`
      : `Supabase Storage rejected the upload (HTTP ${uploadResponse.status}). Check the bucket and server credentials.`;
    return NextResponse.json({ error }, { status: 502 });
  }

  return NextResponse.json({
    url: `${supabaseUrl}/storage/v1/object/public/${bucket}/${objectPath}`,
  });
}
