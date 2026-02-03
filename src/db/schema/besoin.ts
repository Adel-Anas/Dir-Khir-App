import { boolean, pgTable, text, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { user } from "./auth/user";

export const besoin = pgTable("besoin", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  urgent: boolean("urgent").default(false).notNull(),
  authorId: text("author_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  maxParticipants: integer("max_participants").default(1).notNull(),
  whatsapp: text("whatsapp"),
  status: text("status").default("active").notNull(), // active, completed, cancelled
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
}).enableRLS();

export const besoinParticipant = pgTable("besoin_participant", {
  id: text("id").primaryKey(),
  besoinId: text("besoin_id")
    .notNull()
    .references(() => besoin.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
}).enableRLS();

// Relations
export const besoinRelations = relations(besoin, ({ many }) => ({
  participants: many(besoinParticipant),
}));

export const besoinParticipantRelations = relations(besoinParticipant, ({ one }) => ({
  besoin: one(besoin, {
    fields: [besoinParticipant.besoinId],
    references: [besoin.id],
  }),
  user: one(user, {
    fields: [besoinParticipant.userId],
    references: [user.id],
  }),
}));

export type BesoinType = typeof besoin.$inferSelect;
export type BesoinParticipantType = typeof besoinParticipant.$inferSelect;
