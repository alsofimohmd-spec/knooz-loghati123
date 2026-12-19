import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { copies } from "@/db/schema";
import { CopyExecution } from "@/components/CopyView";
import { PLATFORM_NAME } from "@/lib/content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function getCopy(slug: string) {
  const rows = await db.select().from(copies).where(eq(copies.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const row = await getCopy(slug);
  if (!row) return { title: "نسخة غير موجودة" };
  return {
    title: `${row.title ?? "نسخة تنفيذ"} — ${row.schoolName}`,
    description: `نسخة تنفيذ من ${PLATFORM_NAME} لأجل ${row.studentName} في ${row.schoolName}.`,
  };
}

export default async function CopyPage({ params }: Props) {
  const { slug } = await params;
  const row = await getCopy(slug);
  if (!row) notFound();

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 sm:py-12">
      <CopyExecution
        data={{
          slug: row.slug,
          initiativeSlug: row.initiativeSlug,
          title: row.title,
          schoolName: row.schoolName,
          principalName: row.principalName,
          teacherName: row.teacherName,
          studentName: row.studentName,
          className: row.className,
          note: row.note,
        }}
      />
    </div>
  );
}
