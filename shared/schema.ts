import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(), // 'entrepreneur', 'investor', 'mentor'
  phone: text("phone"),
  location: text("location"),
  points: integer("points").default(0),
  isVerified: boolean("is_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const profiles = pgTable("profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  industry: text("industry"),
  stage: text("stage"),
  skills: text("skills").array(),
  goals: text("goals"),
  experience: text("experience"),
  investmentFocus: text("investment_focus").array(),
  ticketSize: text("ticket_size"),
  expertise: text("expertise").array(),
  languages: text("languages").array(),
  availability: text("availability"),
  bio: text("bio"),
});

export const startupIdeas = pgTable("startup_ideas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  stage: text("stage").notNull(),
  fundingRequired: text("funding_required"),
  targetMarket: text("target_market"),
  status: text("status").default("draft"), // 'draft', 'published', 'funded'
  votes: integer("votes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const comments = pgTable("comments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ideaId: varchar("idea_id").references(() => startupIdeas.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const matches = pgTable("matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  matchedUserId: varchar("matched_user_id").references(() => users.id).notNull(),
  score: integer("score").notNull(),
  type: text("type").notNull(), // 'investor', 'mentor', 'entrepreneur'
  status: text("status").default("pending"), // 'pending', 'connected', 'rejected'
  createdAt: timestamp("created_at").defaultNow(),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  badgeId: text("badge_id").notNull(),
  badgeName: text("badge_name").notNull(),
  description: text("description"),
  earnedAt: timestamp("earned_at").defaultNow(),
});

// Schema validations
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  points: true,
  isVerified: true,
});

export const insertProfileSchema = createInsertSchema(profiles).omit({
  id: true,
});

export const insertStartupIdeaSchema = createInsertSchema(startupIdeas).omit({
  id: true,
  votes: true,
  createdAt: true,
});

export const insertCommentSchema = createInsertSchema(comments).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type StartupIdea = typeof startupIdeas.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Match = typeof matches.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type InsertStartupIdea = z.infer<typeof insertStartupIdeaSchema>;
export type InsertComment = z.infer<typeof insertCommentSchema>;
