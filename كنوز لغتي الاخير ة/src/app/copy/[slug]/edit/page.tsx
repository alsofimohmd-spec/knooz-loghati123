import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { copies } from "@/db/schema";
import { CopyEditor } from "@/components/CopyView";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ t?: string }>;
};

export const metadata: Metadata = { title: "تعديل النسخة" };

export default async function CopyEditPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { t } = await searchParams;
  if (!t) notFound();

  const rows = await db.select().from(copies).where(eq(copies.slug, slug)).limit(1);
  const row = rows[0];
  if (!row || row.editToken !== t) notFound();

  return (
    <div className="mx-auto max-w-[980px] px-4 py-8 sm:px-6 sm:py-12">
      <CopyEditor
        token={t}
        viewPath={`/copy/${row.slug}`}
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
