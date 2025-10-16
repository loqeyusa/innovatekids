import { type User, type UpsertUser, type Registration, type InsertRegistration, type MentorRegistration, type InsertMentorRegistration, type NewsletterSubscription, type InsertNewsletterSubscription, type SolutionBuildersRegistration, type InsertSolutionBuildersRegistration } from "@shared/schema";
import { db } from "./db";
import { users, registrations, mentorRegistrations, newsletterSubscriptions, solutionBuildersRegistrations } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserRole(id: string, role: string): Promise<User | undefined>;
  // Registration operations
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistration(id: string): Promise<Registration | undefined>;
  getAllRegistrations(): Promise<Registration[]>;
  // Mentor registration operations
  createMentorRegistration(registration: InsertMentorRegistration): Promise<MentorRegistration>;
  getMentorRegistration(id: string): Promise<MentorRegistration | undefined>;
  getAllMentorRegistrations(): Promise<MentorRegistration[]>;
  // Newsletter subscription operations
  createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getAllNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  // Solution Builders registration operations
  createSolutionBuildersRegistration(registration: InsertSolutionBuildersRegistration): Promise<SolutionBuildersRegistration>;
  getSolutionBuildersRegistration(id: string): Promise<SolutionBuildersRegistration | undefined>;
  getAllSolutionBuildersRegistrations(): Promise<SolutionBuildersRegistration[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserRole(id: string, role: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const [registration] = await db
      .insert(registrations)
      .values({
        program: insertRegistration.program,
        parentName: insertRegistration.parentName,
        email: insertRegistration.email,
        phone: insertRegistration.phone ?? null,
        country: insertRegistration.country ?? null,
        location: insertRegistration.location ?? null,
        children: insertRegistration.children,
      })
      .returning();
    return registration;
  }

  async getRegistration(id: string): Promise<Registration | undefined> {
    const [registration] = await db
      .select()
      .from(registrations)
      .where(eq(registrations.id, id));
    return registration;
  }

  async getAllRegistrations(): Promise<Registration[]> {
    return await db.select().from(registrations);
  }

  async createMentorRegistration(insertMentorRegistration: InsertMentorRegistration): Promise<MentorRegistration> {
    const [mentorRegistration] = await db
      .insert(mentorRegistrations)
      .values({
        name: insertMentorRegistration.name,
        email: insertMentorRegistration.email,
        phone: insertMentorRegistration.phone,
        country: insertMentorRegistration.country ?? null,
        location: insertMentorRegistration.location ?? null,
        expertiseArea: insertMentorRegistration.expertiseArea,
        businessName: insertMentorRegistration.businessName ?? null,
        yearsOfExperience: insertMentorRegistration.yearsOfExperience,
        skills: insertMentorRegistration.skills ?? null,
        bio: insertMentorRegistration.bio ?? null,
      })
      .returning();
    return mentorRegistration;
  }

  async getMentorRegistration(id: string): Promise<MentorRegistration | undefined> {
    const [mentorRegistration] = await db
      .select()
      .from(mentorRegistrations)
      .where(eq(mentorRegistrations.id, id));
    return mentorRegistration;
  }

  async getAllMentorRegistrations(): Promise<MentorRegistration[]> {
    return await db.select().from(mentorRegistrations);
  }

  async createNewsletterSubscription(insertSubscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const [subscription] = await db
      .insert(newsletterSubscriptions)
      .values({
        email: insertSubscription.email,
      })
      .onConflictDoNothing({ target: newsletterSubscriptions.email })
      .returning();
    
    // If no row returned, email already exists - fetch and return it
    if (!subscription) {
      const [existing] = await db
        .select()
        .from(newsletterSubscriptions)
        .where(eq(newsletterSubscriptions.email, insertSubscription.email));
      return existing;
    }
    
    return subscription;
  }

  async getAllNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return await db.select().from(newsletterSubscriptions);
  }

  async createSolutionBuildersRegistration(insertRegistration: InsertSolutionBuildersRegistration): Promise<SolutionBuildersRegistration> {
    const [registration] = await db
      .insert(solutionBuildersRegistrations)
      .values({
        name: insertRegistration.name,
        email: insertRegistration.email,
        phone: insertRegistration.phone,
        country: insertRegistration.country,
        location: insertRegistration.location,
        technicalBackground: insertRegistration.technicalBackground,
        aboutYourself: insertRegistration.aboutYourself,
        currentProject: insertRegistration.currentProject ?? null,
        justHereToLearn: insertRegistration.justHereToLearn ?? "no",
      })
      .returning();
    return registration;
  }

  async getSolutionBuildersRegistration(id: string): Promise<SolutionBuildersRegistration | undefined> {
    const [registration] = await db
      .select()
      .from(solutionBuildersRegistrations)
      .where(eq(solutionBuildersRegistrations.id, id));
    return registration;
  }

  async getAllSolutionBuildersRegistrations(): Promise<SolutionBuildersRegistration[]> {
    return await db.select().from(solutionBuildersRegistrations);
  }
}

export const storage = new DatabaseStorage();
