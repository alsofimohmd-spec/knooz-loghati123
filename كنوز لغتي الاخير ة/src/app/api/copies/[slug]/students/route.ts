import { NextResponse } from "next/server";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { copies, copyStudents } from "@/db/schema";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

async function copyExists(slug: string) {
  const rows = await db.select({ slug: copies.slug }).from(copies).where(eq(copies.slug, slug)).limit(1);
  return rows.length > 0;
}

/** GET: سجل الطلاب في هذه النسخة (يتطلّب رمز التعديل) أو طالب واحد بالاسم (عام) */
export async function GET(req: Request, { params }: Ctx) {
  const { slug } = await params;
  const url = new URL(req.url);
  const name = url.searchParams.get("name")?.trim();
  const token = url.searchParams.get("t");

  if (name) {
    const rows = await db
      .select()
      .from(copyStudents)
      .where(and(eq(copyStudents.copySlug, slug), eq(copyStudents.name, name)))
      .limit(1);
    if (!rows.length) return NextResponse.json(null);
    const r = rows[0];
    return NextResponse.json({ name: r.name, className: r.className, gems: r.gems, stars: r.stars });
  }

  // القائمة الكاملة: خاصة بالمعلمة
  const auth = await db
    .select({ editToken: copies.editToken })
    .from(copies)
    .where(eq(copies.slug, slug))
    .limit(1);
  if (!auth.length || auth[0].editToken !== token) {
    return NextResponse.json({ error: "غير مصرّح" }, { status: 401 });
  }

  const items = await db
    .select()
    .from(copyStudents)
    .where(eq(copyStudents.copySlug, slug))
    .orderBy(desc(copyStudents.gems), desc(copyStudents.updatedAt));

  return NextResponse.json({
    items: items.map((s) => ({
      name: s.name,
      className: s.className,
      gems: s.gems,
      stars: s.stars,
      rounds: s.rounds,
      progress: s.progress ?? {},
      lastActivity: s.lastActivity,
      updatedAt: s.updatedAt?.toISOString?.() ?? String(s.updatedAt),
    })),
  });
}

/** POST: تسجيل الطالب/الطالبة (اسم + صف) داخل النسخة */
export async function POST(req: Request, { params }: Ctx) {
  const { slug } = await params;
  if (!(await copyExists(slug))) {
    return NextResponse.json({ error: "النسخة غير موجودة" }, { status: 404 });
  }

  let body: { name?: string; className?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "جسم الطلب غير صالح" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const className = String(body.className ?? "").trim();
  if (!name) return NextResponse.json({ error: "الاسم مطلوب" }, { status: 400 });
  if (!className) return NextResponse.json({ error: "الصف مطلوب" }, { status: 400 });

  const inserted = await db
    .insert(copyStudents)
    .values({ copySlug: slug, name, className })
    .onConflictDoUpdate({
      target: [copyStudents.copySlug, copyStudents.name],
      set: { className, updatedAt: new Date() },
    })
    .returning();

  const r = inserted[0];
  if (!r) return NextResponse.json({ error: "تعذّر التسجيل" }, { status: 400 });
  return NextResponse.json({ name: r.name, className: r.className, gems: r.gems, stars: r.stars }, { status: 201 });
}

/** PATCH: تحديث جواهر الطالب أو تقدّمه في نشاط داخل هذه النسخة */
export async function PATCH(req: Request, { params }: Ctx) {
  const { slug } = await params;
  if (!(await copyExists(slug))) {
    return NextResponse.json({ error: "النسخة غير موجودة" }, { status: 404 });
  }

  let body: {
    name?: string;
    className?: string;
    gems?: number;
    activity?: string;
    done?: number;
    total?: number;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "جسم الطلب غير صالح" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  if (!name) return NextResponse.json({ error: "الاسم مطلوب" }, { status: 400 });

  // تسجيل الطالب إن لم يكن موجوداً
  await db
    .insert(copyStudents)
    .values({ copySlug: slug, name, className: String(body.className ?? "غير محدد").trim() })
    .onConflictDoNothing({ target: [copyStudents.copySlug, copyStudents.name] });

  const existing = await db
    .select()
    .from(copyStudents)
    .where(and(eq(copyStudents.copySlug, slug), eq(copyStudents.name, name)))
    .limit(1);
  const current = existing[0];

  const set: Partial<typeof copyStudents.$inferInsert> = { updatedAt: new Date() };
  if (typeof body.className === "string" && body.className.trim()) set.className = body.className.trim();
  if (typeof body.gems === "number" && body.gems >= 0) {
    const g = Math.round(body.gems);
    set.gems = g;
    set.stars = Math.max(current?.stars ?? 0, Math.floor(g / 10));
  }
  if (typeof body.activity === "string" && body.activity) set.lastActivity = body.activity;

  if (body.activity && typeof body.done === "number" && typeof body.total === "number") {
    const progress: Record<string, { done: number; total: number }> = { ...(current?.progress ?? {}) };
    const prev = progress[body.activity] ?? { done: 0, total: body.total };
    progress[body.activity] = { done: Math.max(prev.done, body.done), total: body.total };
    set.progress = progress;
    set.rounds = (current?.rounds ?? 0) + 1;
  }

  try {
    const updated = await db
      .update(copyStudents)
      .set(set)
      .where(and(eq(copyStudents.copySlug, slug), eq(copyStudents.name, name)))
      .returning();
    if (!updated.length) return NextResponse.json({ error: "الطالب غير موجود" }, { status: 404 });
    const r = updated[0];
    if (!r) return NextResponse.json({ error: "تعذّر التحديث" }, { status: 400 });
    return NextResponse.json({ name: r.name, className: r.className, gems: r.gems, stars: r.stars });
  } catch {
    return NextResponse.json({ error: "تعذّر التحديث" }, { status: 400 });
  }
}
