import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const adminUsersTable = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: text("role").notNull().default("Admin"),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const adminResourcesTable = pgTable("admin_resources", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(), // social-media-posts | email-blasts | newsletters | docs-for-review | content-for-review
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  status: text("status").notNull().default("Ready for Review"), // Draft | Ready for Review | Needs Revision | Approved | Scheduled
  scheduledDate: text("scheduled_date").notNull().default(""),
  body: text("body").notNull().default(""),
  linkUrl: text("link_url").notNull().default(""),
  linkLabel: text("link_label").notNull().default(""),
  reviewNotes: text("review_notes").notNull().default(""),
  authorName: text("author_name").notNull().default("Jared Myers"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type AdminUser = typeof adminUsersTable.$inferSelect;
export type AdminResource = typeof adminResourcesTable.$inferSelect;
