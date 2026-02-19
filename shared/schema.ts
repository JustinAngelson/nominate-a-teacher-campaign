import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const nominations = pgTable("nominations", {
  id: serial("id").primaryKey(),
  nominatorName: text("nominator_name").notNull(),
  nominatorEmail: text("nominator_email").notNull(),
  teacherName: text("teacher_name").notNull(),
  schoolName: text("school_name").notNull(),
  reason: text("reason").notNull(),
  votes: integer("votes").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertNominationSchema = createInsertSchema(nominations).omit({ 
  id: true, 
  createdAt: true,
  votes: true,
});

export type Nomination = typeof nominations.$inferSelect;
export type InsertNomination = z.infer<typeof insertNominationSchema>;
