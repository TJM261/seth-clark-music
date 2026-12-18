import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const shortLinksTable = pgTable("short_links", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  targetUrl: text("target_url").notNull(),
  label: text("label").notNull().default(""),
  category: text("category").notNull().default("general"), // social | email | newsletter | general
  clicks: integer("clicks").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type ShortLink = typeof shortLinksTable.$inferSelect;
