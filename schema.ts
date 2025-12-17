import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";

// Events table
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  venue: text("venue").notNull(),
  city: text("city").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  description: text("description"),
});

// Tickets table - different ticket listings from various sources
export const tickets = pgTable("tickets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull(),
  section: text("section").notNull(),
  row: text("row"),
  price: real("price").notNull(),
  originalPrice: real("original_price"),
  fees: real("fees").notNull(),
  source: text("source").notNull(),
  sourceType: text("source_type").notNull(),
  quantity: integer("quantity").notNull(),
  isVerified: boolean("is_verified").default(false),
  sellerRating: real("seller_rating"),
});

// Price history for tracking price changes over time
export const priceHistory = pgTable("price_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull(),
  date: text("date").notNull(),
  averagePrice: real("average_price").notNull(),
  lowestPrice: real("lowest_price").notNull(),
  highestPrice: real("highest_price").notNull(),
});

// Price alerts set by users
export const priceAlerts = pgTable("price_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull(),
  email: text("email").notNull(),
  targetPrice: real("target_price").notNull(),
  isActive: boolean("is_active").default(true),
});

// NOTE: Users table is now in shared/models/auth.ts via Replit Auth integration

// Saved searches for users
export const savedSearches = pgTable("saved_searches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  query: text("query"),
  category: text("category"),
  city: text("city"),
  priceMin: real("price_min"),
  priceMax: real("price_max"),
});

// Seller ratings for transparency scoring
export const sellerRatings = pgTable("seller_ratings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sellerName: text("seller_name").notNull().unique(),
  sourceType: text("source_type").notNull(),
  transparencyScore: real("transparency_score").notNull(),
  averageMarkup: real("average_markup"),
  totalTransactions: integer("total_transactions").default(0),
  verifiedSeller: boolean("verified_seller").default(false),
});

// Insert schemas
export const insertEventSchema = createInsertSchema(events).omit({ id: true });
export const insertTicketSchema = createInsertSchema(tickets).omit({ id: true });
export const insertPriceHistorySchema = createInsertSchema(priceHistory).omit({ id: true });
export const insertPriceAlertSchema = createInsertSchema(priceAlerts).omit({ id: true, isActive: true });
export const insertSavedSearchSchema = createInsertSchema(savedSearches).omit({ id: true });
export const insertSellerRatingSchema = createInsertSchema(sellerRatings).omit({ id: true });

// Types
export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;

export type Ticket = typeof tickets.$inferSelect;
export type InsertTicket = z.infer<typeof insertTicketSchema>;

export type PriceHistory = typeof priceHistory.$inferSelect;
export type InsertPriceHistory = z.infer<typeof insertPriceHistorySchema>;

export type PriceAlert = typeof priceAlerts.$inferSelect;
export type InsertPriceAlert = z.infer<typeof insertPriceAlertSchema>;

// Note: User type is now exported from ./models/auth

export type SavedSearch = typeof savedSearches.$inferSelect;
export type InsertSavedSearch = z.infer<typeof insertSavedSearchSchema>;

export type SellerRating = typeof sellerRatings.$inferSelect;
export type InsertSellerRating = z.infer<typeof insertSellerRatingSchema>;

// Extended types for frontend use
export type EventWithStats = Event & {
  lowestPrice: number;
  averagePrice: number;
  ticketCount: number;
  priceDropPercent?: number;
};

export type TicketWithMarkup = Ticket & {
  markupAmount?: number;
  markupPercent?: number;
  isBelowAverage: boolean;
};

// Search/filter types
export const eventCategories = [
  "Concerts",
  "Sports",
  "Theater",
  "Comedy",
  "Festivals",
  "Other"
] as const;

export type EventCategory = typeof eventCategories[number];

export interface SearchFilters {
  query?: string;
  category?: EventCategory;
  city?: string;
  dateFrom?: string;
  dateTo?: string;
  priceMin?: number;
  priceMax?: number;
  sortBy?: "price" | "date" | "popularity" | "deal";
}
