import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema, insertMentorRegistrationSchema } from "@shared/schema";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication
  await setupAuth(app);

  // Demo login endpoint (for testing/development)
  app.post('/api/demo-login', async (req, res) => {
    try {
      const { role } = req.body;
      
      if (!['admin', 'student', 'mentor'].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      // Create a demo user ID based on role
      const demoUserId = `demo-${role}`;
      
      // Upsert the demo user
      const user = await storage.upsertUser({
        id: demoUserId,
        email: `${role}@demo.com`,
        firstName: role.charAt(0).toUpperCase() + role.slice(1),
        lastName: "Demo",
        role: role,
      });

      // Create a proper session object that matches the auth flow
      const demoUser = {
        claims: { 
          sub: demoUserId,
          email: `${role}@demo.com`,
          first_name: role.charAt(0).toUpperCase() + role.slice(1),
          last_name: "Demo"
        },
        expires_at: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days from now
      };

      // Create a session manually for demo user
      (req as any).login(demoUser, (err: any) => {
        if (err) {
          return res.status(500).json({ message: "Failed to create session" });
        }
        res.json(user);
      });
    } catch (error) {
      console.error("Demo login error:", error);
      res.status(500).json({ message: "Failed to login" });
    }
  });

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Public registration routes (for parent registration)
  app.post("/api/registrations", async (req, res) => {
    try {
      const validatedData = insertRegistrationSchema.parse(req.body);
      const registration = await storage.createRegistration(validatedData);
      res.json(registration);
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ error: "Invalid registration data" });
    }
  });

  // Protected admin routes - only admins can view all registrations
  app.get("/api/admin/registrations", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const registrations = await storage.getAllRegistrations();
      res.json(registrations);
    } catch (error) {
      console.error("Error fetching registrations:", error);
      res.status(500).json({ error: "Failed to fetch registrations" });
    }
  });

  app.get("/api/admin/registrations/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const registration = await storage.getRegistration(req.params.id);
      if (!registration) {
        res.status(404).json({ error: "Registration not found" });
        return;
      }
      res.json(registration);
    } catch (error) {
      console.error("Error fetching registration:", error);
      res.status(500).json({ error: "Failed to fetch registration" });
    }
  });

  // Public mentor registration routes
  app.post("/api/mentor-registrations", async (req, res) => {
    try {
      const validatedData = insertMentorRegistrationSchema.parse(req.body);
      const mentorRegistration = await storage.createMentorRegistration(validatedData);
      res.json(mentorRegistration);
    } catch (error) {
      console.error("Mentor registration error:", error);
      res.status(400).json({ error: "Invalid mentor registration data" });
    }
  });

  // Protected admin routes - only admins can view all mentor registrations
  app.get("/api/admin/mentor-registrations", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const mentorRegistrations = await storage.getAllMentorRegistrations();
      res.json(mentorRegistrations);
    } catch (error) {
      console.error("Error fetching mentor registrations:", error);
      res.status(500).json({ error: "Failed to fetch mentor registrations" });
    }
  });

  app.get("/api/admin/mentor-registrations/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const mentorRegistration = await storage.getMentorRegistration(req.params.id);
      if (!mentorRegistration) {
        res.status(404).json({ error: "Mentor registration not found" });
        return;
      }
      res.json(mentorRegistration);
    } catch (error) {
      console.error("Error fetching mentor registration:", error);
      res.status(500).json({ error: "Failed to fetch mentor registration" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
