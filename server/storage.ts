import { type User, type UpsertUser, type Registration, type InsertRegistration, type MentorRegistration, type InsertMentorRegistration } from "@shared/schema";
import { db } from "./db";
import { users, registrations, mentorRegistrations } from "@shared/schema";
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
        skills: insertMentorRegistration.skills,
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
}

export const storage = new DatabaseStorage();
