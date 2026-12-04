import { relations, sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  /** Cliente no Stripe, criado na primeira compra. */
  stripeCustomerId: text("stripe_customer_id").unique(),
  /** Saldo de créditos: cada um gera um PDF. */
  credits: integer("credits").notNull().default(0),
});

export const accounts = pgTable(
  "accounts",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (table) => [
    primaryKey({ columns: [table.provider, table.providerAccountId] }),
  ],
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.identifier, table.token] })],
);

export const resumeStatus = pgEnum("resume_status", ["draft", "generated"]);

export const resumes = pgTable(
  "resumes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    status: resumeStatus("status").notNull().default("draft"),
    // Mesmos campos de `ResumeData["info"]`. Vazios até a primeira edição.
    fullName: text("full_name").notNull().default(""),
    headline: text("headline").notNull().default(""),
    email: text("email").notNull().default(""),
    phone: text("phone").notNull().default(""),
    address: text("address").notNull().default(""),
    linkedin: text("linkedin").notNull().default(""),
    portfolio: text("portfolio").notNull().default(""),
    summary: text("summary").notNull().default(""),
    /** Habilidades e conhecimentos, ex.: ["React", "Inglês avançado"]. */
    skills: text("skills").array().notNull().default(sql`'{}'::text[]`),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index("resumes_user_id_idx").on(table.userId)],
);

/** Liga a linha ao currículo e guarda a ordem definida no formulário. */
const resumeItemColumns = {
  id: uuid("id").defaultRandom().primaryKey(),
  resumeId: uuid("resume_id")
    .notNull()
    .references(() => resumes.id, { onDelete: "cascade" }),
  position: integer("position").notNull().default(0),
};

export const resumeExperiences = pgTable(
  "resume_experiences",
  {
    ...resumeItemColumns,
    role: text("role").notNull(),
    company: text("company").notNull().default(""),
    /** Formato MM/AAAA. */
    startDate: text("start_date").notNull().default(""),
    /** Formato MM/AAAA. Ignorado quando `current` é true. */
    endDate: text("end_date").notNull().default(""),
    current: boolean("current").notNull().default(false),
    description: text("description").notNull().default(""),
    /** Uma atividade/entrega por linha. */
    activities: text("activities").notNull().default(""),
  },
  (table) => [index("resume_experiences_resume_id_idx").on(table.resumeId)],
);

export const resumeEducations = pgTable(
  "resume_educations",
  {
    ...resumeItemColumns,
    institution: text("institution").notNull(),
    /** Graduação, pós-graduação, MBA, mestrado, doutorado… */
    degree: text("degree").notNull().default(""),
    course: text("course").notNull().default(""),
    /** Ex.: "Concluído em 2020" ou "Em andamento, previsão de conclusão em 2026". */
    status: text("status").notNull().default(""),
  },
  (table) => [index("resume_educations_resume_id_idx").on(table.resumeId)],
);

export const resumeCourses = pgTable(
  "resume_courses",
  {
    ...resumeItemColumns,
    name: text("name").notNull(),
    institution: text("institution").notNull().default(""),
    /** Formato AAAA. */
    year: text("year").notNull().default(""),
  },
  (table) => [index("resume_courses_resume_id_idx").on(table.resumeId)],
);

export const resumesRelations = relations(resumes, ({ one, many }) => ({
  user: one(users, { fields: [resumes.userId], references: [users.id] }),
  experiences: many(resumeExperiences),
  educations: many(resumeEducations),
  courses: many(resumeCourses),
}));

export const resumeExperiencesRelations = relations(
  resumeExperiences,
  ({ one }) => ({
    resume: one(resumes, {
      fields: [resumeExperiences.resumeId],
      references: [resumes.id],
    }),
  }),
);

export const resumeEducationsRelations = relations(
  resumeEducations,
  ({ one }) => ({
    resume: one(resumes, {
      fields: [resumeEducations.resumeId],
      references: [resumes.id],
    }),
  }),
);

export const resumeCoursesRelations = relations(resumeCourses, ({ one }) => ({
  resume: one(resumes, {
    fields: [resumeCourses.resumeId],
    references: [resumes.id],
  }),
}));

/** Compras de créditos confirmadas pelo Stripe. O id da sessão impede crédito em dobro. */
export const creditPurchases = pgTable(
  "credit_purchases",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    stripeSessionId: text("stripe_session_id").notNull().unique(),
    credits: integer("credits").notNull(),
    /** Valor pago em centavos. */
    amount: integer("amount").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  },
  (table) => [index("credit_purchases_user_id_idx").on(table.userId)],
);
