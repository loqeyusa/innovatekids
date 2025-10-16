import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema, insertMentorRegistrationSchema, insertNewsletterSubscriptionSchema, insertSolutionBuildersRegistrationSchema } from "@shared/schema";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication
  await setupAuth(app);

  // Email/Password login endpoint
  app.post('/api/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      // Get user by email
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Check if user has a password set
      if (!user.password) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Verify password
      const passwordMatch = await bcrypt.compare(password, user.password);
      
      if (!passwordMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Create a session object that matches the auth flow
      const sessionUser = {
        claims: { 
          sub: user.id,
          email: user.email,
          first_name: user.firstName || "",
          last_name: user.lastName || ""
        },
        expires_at: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days from now
      };

      // Create a session manually
      (req as any).login(sessionUser, (err: any) => {
        if (err) {
          return res.status(500).json({ message: "Failed to create session" });
        }
        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword, role: user.role });
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Failed to login" });
    }
  });

  // Signup endpoint (for creating new users)
  app.post('/api/signup', async (req, res) => {
    try {
      const { email, password, firstName, lastName } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
      }

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user - ALWAYS default to "student" role for security
      // Admin users must be created through a separate protected endpoint
      const user = await storage.upsertUser({
        email,
        password: hashedPassword,
        firstName: firstName || "",
        lastName: lastName || "",
        role: "student", // Force student role for public signup
      });

      // Create a session object
      const sessionUser = {
        claims: { 
          sub: user.id,
          email: user.email,
          first_name: user.firstName || "",
          last_name: user.lastName || ""
        },
        expires_at: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days from now
      };

      // Create a session
      (req as any).login(sessionUser, (err: any) => {
        if (err) {
          return res.status(500).json({ message: "Failed to create session" });
        }
        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword, role: user.role });
      });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ message: "Failed to signup" });
    }
  });

  // Protected admin creation endpoint - only accessible by existing admins
  app.post('/api/admin/create-user', isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { email, password, firstName, lastName, role } = req.body;
      
      if (!email || !password || !role) {
        return res.status(400).json({ message: "Email, password, and role are required" });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
      }

      // Validate role
      if (!['admin', 'student', 'mentor'].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user with specified role
      const user = await storage.upsertUser({
        email,
        password: hashedPassword,
        firstName: firstName || "",
        lastName: lastName || "",
        role,
      });

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Admin create user error:", error);
      res.status(500).json({ message: "Failed to create user" });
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

  // Solution Builders registration routes (for 18+ individual registration)
  app.post("/api/solution-builders-registrations", async (req, res) => {
    try {
      const validatedData = insertSolutionBuildersRegistrationSchema.parse(req.body);
      const registration = await storage.createSolutionBuildersRegistration(validatedData);
      res.json(registration);
    } catch (error) {
      console.error("Solution Builders registration error:", error);
      res.status(400).json({ error: "Invalid solution builders registration data" });
    }
  });

  // Protected admin routes - only admins can view all solution builders registrations
  app.get("/api/admin/solution-builders-registrations", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const registrations = await storage.getAllSolutionBuildersRegistrations();
      res.json(registrations);
    } catch (error) {
      console.error("Error fetching solution builders registrations:", error);
      res.status(500).json({ error: "Failed to fetch solution builders registrations" });
    }
  });

  app.get("/api/admin/solution-builders-registrations/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const registration = await storage.getSolutionBuildersRegistration(req.params.id);
      if (!registration) {
        res.status(404).json({ error: "Solution builders registration not found" });
        return;
      }
      res.json(registration);
    } catch (error) {
      console.error("Error fetching solution builders registration:", error);
      res.status(500).json({ error: "Failed to fetch solution builders registration" });
    }
  });

  // Newsletter subscription routes
  app.post("/api/newsletter-subscribe", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(validatedData);
      res.json({ success: true, subscription });
    } catch (error: any) {
      console.error("Newsletter subscription error:", error);
      if (error.name === 'ZodError') {
        res.status(400).json({ error: "Invalid email address" });
      } else {
        res.status(400).json({ error: "Failed to subscribe to newsletter" });
      }
    }
  });

  // Protected admin route - only admins can view all newsletter subscriptions
  app.get("/api/admin/newsletter-subscriptions", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const subscriptions = await storage.getAllNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      console.error("Error fetching newsletter subscriptions:", error);
      res.status(500).json({ error: "Failed to fetch newsletter subscriptions" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
