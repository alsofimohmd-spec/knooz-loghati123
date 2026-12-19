import { pgTable, uuid, varchar, text, timestamp, integer, jsonb, index, unique } from "drizzle-orm/pg-core";

/**
 * كل "نسخة" هي منتج معرفي مستقل تماماً عن غيرها:
 * رابط مشاهدة وتنفيذ عام + رابط تعديل خاص (رمز سري).
 */
export const copies = pgTable("copies", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  editToken: varchar("edit_token", { length: 64 }).notNull().unique(),
  initiativeSlug: varchar("initiative_slug", { length: 64 }).notNull(),
  title: varchar("title", { length: 160 }),
  schoolName: varchar("school_name", { length: 160 }).notNull(),
  principalName: varchar("principal_name", { length: 120 }).notNull(),
  teacherName: varchar("teacher_name", { length: 120 }).notNull(),
  studentName: varchar("student_name", { length: 120 }).notNull(),
  className: varchar("class_name", { length: 80 }),
  note: text("note"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

/**
 * تسجيل الطالب/الطالبة داخل النسخة: الاسم + الصف + التقدّم (الجواهر والنجوم).
 * كل سجل مرتبط بنسخة واحدة فقط — منفصل عن أي نسخة أخرى.
 */
export const copyStudents = pgTable(
  "copy_students",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    copySlug: varchar("copy_slug", { length: 64 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    className: varchar("class_name", { length: 80 }).notNull(),
    gems: integer("gems").notNull().default(0),
    stars: integer("stars").notNull().default(0),
    rounds: integer("rounds").notNull().default(0),
    /** تفصيل التقدّم لكل نشاط داخل هذه النسخة */
    progress: jsonb("progress").$type<Record<string, { done: number; total: number }>>().default({}),
    lastActivity: varchar("last_activity", { length: 64 }),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  },
  (t) => [unique("copy_students_unique_name").on(t.copySlug, t.name), index("copy_students_slug_idx").on(t.copySlug)]
);

export type CopyRow = typeof copies.$inferSelect;
export type NewCopyRow = typeof copies.$inferInsert;
export type StudentRow = typeof copyStudents.$inferSelect;
export type NewStudentRow = typeof copyStudents.$inferInsert;
