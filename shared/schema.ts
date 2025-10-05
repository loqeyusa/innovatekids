import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

const childSchema = z.object({
  name: z.string().min(1, "Child name is required"),
  age: z.string().min(1, "Child age is required"),
  interests: z.string().optional(),
  experience: z.string().optional(),
});

export type Child = z.infer<typeof childSchema>;

export const registrations = pgTable("registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  program: text("program").notNull(),
  parentName: text("parent_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  children: jsonb("children").notNull().$type<Child[]>(),
});

export const insertRegistrationSchema = createInsertSchema(registrations).omit({
  id: true,
}).extend({
  children: z.array(childSchema).min(1, "At least one child is required"),
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrations.$inferSelect;
