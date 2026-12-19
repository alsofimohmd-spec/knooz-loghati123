import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { randomBytes } from "crypto";
import { db } from "@/db";
import { copies, type NewCopyRow } from "@/db/schema";
import { INITIATIVES, SCHOOL_DEFAULT } from "@/lib/content";

export const dynamic = "force-dynamic";

const REQUIRED = ["schoolName", "principalName", "teacherName", "studentName"] as const;

const makeSlug = () =>
  `${randomBytes(3).toString("hex")}-${Date.now().toString(36)}`;
const makeToken = () => randomBytes(18).toString("hex");

const DEMO: NewCopyRow[] = [
  {
    slug: "demo-umaima-1",
    editToken: "demo-edit-token-umaima-0001",
    initiativeSlug: INITIATIVES[0].slug,
    title: "نسخة التجربة الأولى",
    schoolName: SCHOOL_DEFAULT,
    principalName: "أ. نورة العتيبي",
    teacherName: "أ. هند الشمري",
    studentName: "لمى عبدالله",
    className: "الروضة الثانية — مجموعة ب",
    note: "جلسة ١٠ دقائق بعد الحصة الأولى: الاستماع إلى ثلاث كلمات ثم الاختيار من أربعة خيارات. المتابعة بالجوهرة بعد كل إجابة صحيحة.",
  },
  {
    slug: "demo-nakheel-2",
    editToken: "demo-edit-token-nakheel-0002",
    initiativeSlug: INITIATIVES[2].slug,
    title: "أنا أقرأ · الأسبوع الرابع",
    schoolName: "روضة النخيل الأهلية",
    principalName: "أ. سارة القحطاني",
    teacherName: "أ. منى الزهراني",
    studentName: "يوسف العنزي",
    className: "الصف الأول — مجموعة أ",
    note: "ترتيب الحروف لخمس كلمات، ثم إكمال الحرف الأول لكل كلمة.",
  },
];

async function seedIfEmpty() {
  const existing = await db.select({ slug: copies.slug }).from(copies).limit(1);
  if (existing.length === 0) {
    await db.insert(copies).values(DEMO).onConflictDoNothing();
  }
}

export async function GET() {
  await seedIfEmpty();
  const rows = await db
    .select({
      slug: copies.slug,
      title: copies.title,
      schoolName: copies.schoolName,
      principalName: copies.principalName,
      teacherName: copies.teacherName,
      studentName: copies.studentName,
      className: copies.className,
      initiativeSlug: copies.initiativeSlug,
      createdAt: copies.createdAt,
    })
    .from(copies)
    .orderBy(desc(copies.createdAt));

  return NextResponse.json({ items: rows });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "جسم الطلب غير صالح" }, { status: 400 });
  }

  for (const key of REQUIRED) {
    const value = String(body[key] ?? "").trim();
    if (!value) {
      return NextResponse.json({ error: `الحقل مطلوب: ${key}` }, { status: 400 });
    }
  }

  const initiativeSlug = INITIATIVES.some((i) => i.slug === body.initiativeSlug)
    ? String(body.initiativeSlug)
    : INITIATIVES[0].slug;

  const row: NewCopyRow = {
    slug: makeSlug(),
    editToken: makeToken(),
    initiativeSlug,
    title: String(body.title ?? "").trim() || null,
    schoolName: String(body.schoolName).trim(),
    principalName: String(body.principalName).trim(),
    teacherName: String(body.teacherName).trim(),
    studentName: String(body.studentName).trim(),
    className: String(body.className ?? "").trim() || null,
    note: String(body.note ?? "").trim() || null,
  };

  const inserted = await db.insert(copies).values(row).returning({
    slug: copies.slug,
    editToken: copies.editToken,
  });

  return NextResponse.json(inserted[0], { status: 201 });
}
