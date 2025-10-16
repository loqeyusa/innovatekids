import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table with roles
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password"),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role").notNull().default("student"), // admin, student, mentor
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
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
  country: text("country"),
  location: text("location"),
  children: jsonb("children").notNull().$type<Child[]>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrations).omit({
  id: true,
  createdAt: true,
}).extend({
  children: z.array(childSchema).min(1, "At least one child is required"),
  country: z.string().min(1, "Country is required"),
  location: z.string().min(1, "Location is required"),
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrations.$inferSelect;

// Mentor registrations table
export const mentorRegistrations = pgTable("mentor_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  country: text("country"),
  location: text("location"),
  expertiseArea: text("expertise_area").notNull(),
  businessName: text("business_name"),
  yearsOfExperience: text("years_of_experience").notNull(),
  skills: text("skills"),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMentorRegistrationSchema = createInsertSchema(mentorRegistrations).omit({
  id: true,
  createdAt: true,
}).extend({
  country: z.string().min(1, "Country is required"),
  location: z.string().min(1, "Location is required"),
  skills: z.string().optional(),
  bio: z.string().min(1, "Bio is required"),
});

export type InsertMentorRegistration = z.infer<typeof insertMentorRegistrationSchema>;
export type MentorRegistration = typeof mentorRegistrations.$inferSelect;

// Newsletter subscriptions table
export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertNewsletterSubscriptionSchema = createInsertSchema(newsletterSubscriptions).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
});

export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSubscriptionSchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;

// Solution Builders registrations table (individual registration for 18+)
export const solutionBuildersRegistrations = pgTable("solution_builders_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  country: text("country").notNull(),
  location: text("location").notNull(),
  technicalBackground: text("technical_background").notNull(),
  aboutYourself: text("about_yourself").notNull(),
  currentProject: text("current_project"),
  justHereToLearn: text("just_here_to_learn").notNull().default("no"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSolutionBuildersRegistrationSchema = createInsertSchema(solutionBuildersRegistrations).omit({
  id: true,
  createdAt: true,
}).extend({
  country: z.string().min(1, "Country is required"),
  location: z.string().min(1, "Location is required"),
  technicalBackground: z.string().min(1, "Technical background is required"),
  aboutYourself: z.string().min(1, "Please tell us about yourself"),
  currentProject: z.string().optional(),
  justHereToLearn: z.string().default("no"),
});

export type InsertSolutionBuildersRegistration = z.infer<typeof insertSolutionBuildersRegistrationSchema>;
export type SolutionBuildersRegistration = typeof solutionBuildersRegistrations.$inferSelect;
