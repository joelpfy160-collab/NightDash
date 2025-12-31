import { pgTable, text, serial, boolean, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const trafficRoutes = pgTable("traffic_routes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  isEnabled: boolean("is_enabled").default(true),
});

export const newsBookmarks = pgTable("news_bookmarks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  url: text("url").notNull(),
  source: text("source"),
  savedAt: timestamp("saved_at").defaultNow(),
});

export const stockWatchlist = pgTable("stock_watchlist", {
  id: serial("id").primaryKey(),
  symbol: text("symbol").notNull().unique(),
  name: text("name"),
  shares: integer("shares").default(0),
});

export const calendarEvents = pgTable("calendar_events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  time: text("time"),
  description: text("description"),
});

export const insertTrafficRouteSchema = createInsertSchema(trafficRoutes).omit({ id: true });
export const insertNewsBookmarkSchema = createInsertSchema(newsBookmarks).omit({ id: true, savedAt: true });
export const insertStockSchema = createInsertSchema(stockWatchlist).omit({ id: true });
export const insertCalendarEventSchema = createInsertSchema(calendarEvents).omit({ id: true });

export type TrafficRoute = typeof trafficRoutes.$inferSelect;
export type InsertTrafficRoute = z.infer<typeof insertTrafficRouteSchema>;
export type NewsBookmark = typeof newsBookmarks.$inferSelect;
export type InsertNewsBookmark = z.infer<typeof insertNewsBookmarkSchema>;
export type StockWatchlistItem = typeof stockWatchlist.$inferSelect;
export type InsertStock = z.infer<typeof insertStockSchema>;
export type CalendarEvent = typeof calendarEvents.$inferSelect;
export type InsertCalendarEvent = z.infer<typeof insertCalendarEventSchema>;
