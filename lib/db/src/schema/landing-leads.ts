import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const landingLeadsTable = pgTable("landing_leads", {
  id: serial("id").primaryKey(),
  pageId: text("page_id").notNull(),
  slug: text("slug").notNull(),
  pageTitle: text("page_title").notNull(),
  emailSubject: text("email_subject").notNull(),
  firstName: text("first_name").notNull(),
  email: text("email").notNull(),
  marketingOptIn: text("marketing_opt_in").notNull().default("No"),
  fieldsJson: text("fields_json").notNull().default("{}"),
  utmSource: text("utm_source").notNull().default(""),
  utmMedium: text("utm_medium").notNull().default(""),
  utmCampaign: text("utm_campaign").notNull().default(""),
  referrer: text("referrer").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type LandingLead = typeof landingLeadsTable.$inferSelect;
