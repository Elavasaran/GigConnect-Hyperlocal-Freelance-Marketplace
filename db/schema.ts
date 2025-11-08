import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';



// Auth tables for better-auth
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .$defaultFn(() => new Date())
    .notNull(),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: integer("access_token_expires_at", {
    mode: "timestamp",
  }),
  refreshTokenExpiresAt: integer("refresh_token_expires_at", {
    mode: "timestamp",
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
});

// Add new tables for GigConnect marketplace

export const userProfiles = sqliteTable('user_profiles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: text('user_id').notNull().unique().references(() => user.id, { onDelete: 'cascade' }),
  role: text('role').notNull(), // "client", "freelancer", "admin"
  location: text('location'),
  phone: text('phone'),
  bio: text('bio'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const freelancerProfiles = sqliteTable('freelancer_profiles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: text('user_id').notNull().unique().references(() => user.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  skills: text('skills', { mode: 'json' }).notNull(), // JSON array of skills
  hourlyRate: real('hourly_rate').notNull(),
  experienceYears: integer('experience_years').notNull(),
  portfolioUrl: text('portfolio_url'),
  availability: text('availability').notNull().default('available'), // "available", "busy", "unavailable"
  totalEarnings: real('total_earnings').notNull().default(0),
  completedJobs: integer('completed_jobs').notNull().default(0),
  rating: real('rating').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const gigs = sqliteTable('gigs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  clientId: text('client_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull(), // "design", "writing", "development", "repair", etc.
  budgetMin: real('budget_min').notNull(),
  budgetMax: real('budget_max').notNull(),
  location: text('location').notNull(),
  requiredSkills: text('required_skills', { mode: 'json' }).notNull(), // JSON array
  status: text('status').notNull().default('open'), // "open", "in_progress", "completed", "cancelled"
  deadline: text('deadline'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const applications = sqliteTable('applications', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  gigId: integer('gig_id').notNull().references(() => gigs.id, { onDelete: 'cascade' }),
  freelancerId: text('freelancer_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  coverLetter: text('cover_letter').notNull(),
  proposedRate: real('proposed_rate').notNull(),
  status: text('status').notNull().default('pending'), // "pending", "accepted", "rejected", "withdrawn"
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const reviews = sqliteTable('reviews', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  gigId: integer('gig_id').notNull().references(() => gigs.id, { onDelete: 'cascade' }),
  reviewerId: text('reviewer_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  revieweeId: text('reviewee_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  rating: integer('rating').notNull(), // 1-5 stars
  comment: text('comment').notNull(),
  createdAt: text('created_at').notNull(),
});

export const messages = sqliteTable('messages', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  conversationId: text('conversation_id').notNull(),
  senderId: text('sender_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  receiverId: text('receiver_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  gigId: integer('gig_id').references(() => gigs.id, { onDelete: 'set null' }),
  content: text('content').notNull(),
  read: integer('read', { mode: 'boolean' }).notNull().default(false),
  createdAt: text('created_at').notNull(),
});

export const payments = sqliteTable('payments', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  gigId: integer('gig_id').notNull().references(() => gigs.id, { onDelete: 'cascade' }),
  clientId: text('client_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  freelancerId: text('freelancer_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  amount: real('amount').notNull(),
  status: text('status').notNull().default('pending'), // "pending", "completed", "refunded", "failed"
  stripePaymentIntentId: text('stripe_payment_intent_id'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});