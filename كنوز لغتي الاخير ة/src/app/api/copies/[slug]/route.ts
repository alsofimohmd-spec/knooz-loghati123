import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { copies } from "@/db/schema";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

async function authorized(slug: string, req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("t") ?? "";
  if (!token) return null;
  const rows = await db.select().from(copies).where(eq(copies.slug, slug)).limit(1);
  if (!rows.length) return null;
  return rows[0].editToken === token ? rows[0] : null;
}

export async function GET(req: Request, { params }: Ctx) {
  const { slug } = await params;
  const row = await authorized(slug, req);
  if (!row) return NextResponse.json({ error: "غير مصرّح" }, { status: 401 });
  return NextResponse.json(row);
}

export async function PATCH(req: Request, { params }: Ctx) {
  const { slug } = await params;
  const row = await authorized(slug, req);
  if (!row) return NextResponse.json({ error: "غير مصرّح" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "جسم الطلب غير صالح" }, { status: 400 });
  }

  const patch: Partial<typeof copies.$inferInsert> = {};
  const str = (v: unknown) => String(v ?? "").trim();
  if (typeof body.schoolName === "string" && str(body.schoolName)) patch.schoolName = str(body.schoolName);
  if (typeof body.principalName === "string" && str(body.principalName)) patch.principalName = str(body.principalName);
  if (typeof body.teacherName === "string" && str(body.teacherName)) patch.teacherName = str(body.teacherName);
  if (typeof body.studentName === "string" && str(body.studentName)) patch.studentName = str(body.studentName);
  if (typeof body.className === "string") patch.className = str(body.className) || null;
  if (typeof body.title === "string") patch.title = str(body.title) || null;
  if (typeof body.note === "string") patch.note = str(body.note) || null;
  if (typeof body.initiativeSlug === "string" && body.initiativeSlug) patch.initiativeSlug = body.initiativeSlug;

  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "لا توجد تغييرات" }, { status: 400 });
  }

  const updated = await db.update(copies).set(patch).where(eq(copies.slug, slug)).returning({
    slug: copies.slug,
    schoolName: copies.schoolName,
    principalName: copies.principalName,
    teacherName: copies.teacherName,
    studentName: copies.studentName,
  });

  return NextResponse.json(updated[0]);
}

export async function DELETE(req: Request, { params }: Ctx) {
  const { slug } = await params;
  const row = await authorized(slug, req);
  if (!row) return NextResponse.json({ error: "غير مصرّح" }, { status: 401 });
  await db.delete(copies).where(eq(copies.slug, slug));
  return NextResponse.json({ ok: true });
}
