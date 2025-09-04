import { 
  type User, 
  type Profile,
  type StartupIdea,
  type Comment,
  type Match,
  type Achievement,
  type InsertUser,
  type InsertProfile,
  type InsertStartupIdea,
  type InsertComment
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;

  // Profile operations
  getProfile(userId: string): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile | undefined>;

  // Startup idea operations
  getStartupIdeas(userId?: string): Promise<StartupIdea[]>;
  getStartupIdea(id: string): Promise<StartupIdea | undefined>;
  createStartupIdea(idea: InsertStartupIdea): Promise<StartupIdea>;
  updateStartupIdea(id: string, updates: Partial<StartupIdea>): Promise<StartupIdea | undefined>;
  voteForIdea(ideaId: string): Promise<void>;

  // Comment operations
  getComments(ideaId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;

  // Match operations
  getMatches(userId: string): Promise<Match[]>;
  createMatch(userId: string, matchedUserId: string, score: number, type: string): Promise<Match>;
  updateMatchStatus(id: string, status: string): Promise<void>;

  // Achievement operations
  getUserAchievements(userId: string): Promise<Achievement[]>;
  addAchievement(userId: string, badgeId: string, badgeName: string, description: string): Promise<Achievement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private profiles: Map<string, Profile> = new Map();
  private startupIdeas: Map<string, StartupIdea> = new Map();
  private comments: Map<string, Comment> = new Map();
  private matches: Map<string, Match> = new Map();
  private achievements: Map<string, Achievement> = new Map();

  constructor() {
    // Initialize with dummy data
    this.initializeDummyData();
  }

  private initializeDummyData() {
    // Create dummy users
    const entrepreneur: User = {
      id: "ent-1",
      firstName: "Rahul",
      lastName: "Sharma",
      email: "rahul@example.com",
      password: "password",
      role: "entrepreneur",
      phone: "+91 98765 43210",
      location: "Bangalore, India",
      points: 1250,
      isVerified: true,
      createdAt: new Date(),
    };

    const investor: User = {
      id: "inv-1",
      firstName: "Priya",
      lastName: "Patel",
      email: "priya@example.com",
      password: "password",
      role: "investor",
      phone: "+91 98765 43211",
      location: "Mumbai, India",
      points: 2500,
      isVerified: true,
      createdAt: new Date(),
    };

    const mentor: User = {
      id: "men-1",
      firstName: "Arjun",
      lastName: "Singh",
      email: "arjun@example.com",
      password: "password",
      role: "mentor",
      phone: "+91 98765 43212",
      location: "Delhi, India",
      points: 3000,
      isVerified: true,
      createdAt: new Date(),
    };

    this.users.set(entrepreneur.id, entrepreneur);
    this.users.set(investor.id, investor);
    this.users.set(mentor.id, mentor);

    // Create dummy profiles
    const entProfile: Profile = {
      id: "prof-1",
      userId: entrepreneur.id,
      industry: "Technology",
      stage: "MVP Development",
      skills: ["Product Development", "Technology", "Marketing"],
      goals: "Looking for seed funding and technical mentorship to scale my fintech platform",
      experience: "2-5 years",
      investmentFocus: null,
      ticketSize: null,
      expertise: null,
      languages: ["English", "Hindi"],
      availability: null,
      bio: null,
    };

    this.profiles.set(entProfile.id, entProfile);

    // Create dummy startup ideas
    const idea1: StartupIdea = {
      id: "idea-1",
      userId: entrepreneur.id,
      title: "EcoDelivery Platform",
      description: "Sustainable last-mile delivery using electric vehicles and AI route optimization",
      category: "Green Tech",
      stage: "MVP Development",
      fundingRequired: "₹50 Lakhs",
      targetMarket: "Urban consumers and e-commerce businesses",
      status: "published",
      votes: 23,
      createdAt: new Date(),
    };

    this.startupIdeas.set(idea1.id, idea1);

    // Create dummy matches
    const match1: Match = {
      id: "match-1",
      userId: entrepreneur.id,
      matchedUserId: investor.id,
      score: 95,
      type: "investor",
      status: "pending",
      createdAt: new Date(),
    };

    this.matches.set(match1.id, match1);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      points: 0,
      isVerified: false,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getProfile(userId: string): Promise<Profile | undefined> {
    return Array.from(this.profiles.values()).find(profile => profile.userId === userId);
  }

  async createProfile(insertProfile: InsertProfile): Promise<Profile> {
    const id = randomUUID();
    const profile: Profile = { ...insertProfile, id };
    this.profiles.set(id, profile);
    return profile;
  }

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile | undefined> {
    const profile = Array.from(this.profiles.values()).find(p => p.userId === userId);
    if (!profile) return undefined;
    const updatedProfile = { ...profile, ...updates };
    this.profiles.set(profile.id, updatedProfile);
    return updatedProfile;
  }

  async getStartupIdeas(userId?: string): Promise<StartupIdea[]> {
    const ideas = Array.from(this.startupIdeas.values());
    return userId ? ideas.filter(idea => idea.userId === userId) : ideas;
  }

  async getStartupIdea(id: string): Promise<StartupIdea | undefined> {
    return this.startupIdeas.get(id);
  }

  async createStartupIdea(insertIdea: InsertStartupIdea): Promise<StartupIdea> {
    const id = randomUUID();
    const idea: StartupIdea = {
      ...insertIdea,
      id,
      votes: 0,
      createdAt: new Date(),
    };
    this.startupIdeas.set(id, idea);
    return idea;
  }

  async updateStartupIdea(id: string, updates: Partial<StartupIdea>): Promise<StartupIdea | undefined> {
    const idea = this.startupIdeas.get(id);
    if (!idea) return undefined;
    const updatedIdea = { ...idea, ...updates };
    this.startupIdeas.set(id, updatedIdea);
    return updatedIdea;
  }

  async voteForIdea(ideaId: string): Promise<void> {
    const idea = this.startupIdeas.get(ideaId);
    if (idea) {
      const updatedIdea = { ...idea, votes: idea.votes + 1 };
      this.startupIdeas.set(ideaId, updatedIdea);
    }
  }

  async getComments(ideaId: string): Promise<Comment[]> {
    return Array.from(this.comments.values()).filter(comment => comment.ideaId === ideaId);
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const id = randomUUID();
    const comment: Comment = {
      ...insertComment,
      id,
      createdAt: new Date(),
    };
    this.comments.set(id, comment);
    return comment;
  }

  async getMatches(userId: string): Promise<Match[]> {
    return Array.from(this.matches.values()).filter(match => match.userId === userId);
  }

  async createMatch(userId: string, matchedUserId: string, score: number, type: string): Promise<Match> {
    const id = randomUUID();
    const match: Match = {
      id,
      userId,
      matchedUserId,
      score,
      type,
      status: "pending",
      createdAt: new Date(),
    };
    this.matches.set(id, match);
    return match;
  }

  async updateMatchStatus(id: string, status: string): Promise<void> {
    const match = this.matches.get(id);
    if (match) {
      const updatedMatch = { ...match, status };
      this.matches.set(id, updatedMatch);
    }
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(achievement => achievement.userId === userId);
  }

  async addAchievement(userId: string, badgeId: string, badgeName: string, description: string): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = {
      id,
      userId,
      badgeId,
      badgeName,
      description,
      earnedAt: new Date(),
    };
    this.achievements.set(id, achievement);
    return achievement;
  }
}

export const storage = new MemStorage();
