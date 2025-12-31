import { db } from "./db";
import { trafficRoutes, stockWatchlist, calendarEvents, newsBookmarks,
  type TrafficRoute, type InsertTrafficRoute, type StockWatchlistItem, type InsertStock,
  type CalendarEvent, type InsertCalendarEvent, type NewsBookmark, type InsertNewsBookmark
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getTrafficRoutes(): Promise<TrafficRoute[]>;
  createTrafficRoute(route: InsertTrafficRoute): Promise<TrafficRoute>;
  updateTrafficRoute(id: number, route: Partial<InsertTrafficRoute>): Promise<TrafficRoute | undefined>;
  deleteTrafficRoute(id: number): Promise<void>;

  getStocks(): Promise<StockWatchlistItem[]>;
  createStock(stock: InsertStock): Promise<StockWatchlistItem>;
  updateStock(id: number, stock: Partial<InsertStock>): Promise<StockWatchlistItem | undefined>;
  deleteStock(id: number): Promise<void>;

  getCalendarEvents(): Promise<CalendarEvent[]>;
  createCalendarEvent(event: InsertCalendarEvent): Promise<CalendarEvent>;
  deleteCalendarEvent(id: number): Promise<void>;

  getNewsBookmarks(): Promise<NewsBookmark[]>;
  createNewsBookmark(bookmark: InsertNewsBookmark): Promise<NewsBookmark>;
  deleteNewsBookmark(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getTrafficRoutes(): Promise<TrafficRoute[]> {
    return await db.select().from(trafficRoutes);
  }

  async createTrafficRoute(route: InsertTrafficRoute): Promise<TrafficRoute> {
    const [result] = await db.insert(trafficRoutes).values(route).returning();
    return result;
  }

  async updateTrafficRoute(id: number, update: Partial<InsertTrafficRoute>): Promise<TrafficRoute | undefined> {
    const [result] = await db.update(trafficRoutes).set(update).where(eq(trafficRoutes.id, id)).returning();
    return result;
  }

  async deleteTrafficRoute(id: number): Promise<void> {
    await db.delete(trafficRoutes).where(eq(trafficRoutes.id, id));
  }

  async getStocks(): Promise<StockWatchlistItem[]> {
    return await db.select().from(stockWatchlist);
  }

  async createStock(stock: InsertStock): Promise<StockWatchlistItem> {
    const [result] = await db.insert(stockWatchlist).values(stock).returning();
    return result;
  }

  async updateStock(id: number, update: Partial<InsertStock>): Promise<StockWatchlistItem | undefined> {
    const [result] = await db.update(stockWatchlist).set(update).where(eq(stockWatchlist.id, id)).returning();
    return result;
  }

  async deleteStock(id: number): Promise<void> {
    await db.delete(stockWatchlist).where(eq(stockWatchlist.id, id));
  }

  async getCalendarEvents(): Promise<CalendarEvent[]> {
    return await db.select().from(calendarEvents);
  }

  async createCalendarEvent(event: InsertCalendarEvent): Promise<CalendarEvent> {
    const [result] = await db.insert(calendarEvents).values(event).returning();
    return result;
  }

  async deleteCalendarEvent(id: number): Promise<void> {
    await db.delete(calendarEvents).where(eq(calendarEvents.id, id));
  }

  async getNewsBookmarks(): Promise<NewsBookmark[]> {
    return await db.select().from(newsBookmarks);
  }

  async createNewsBookmark(bookmark: InsertNewsBookmark): Promise<NewsBookmark> {
    const [result] = await db.insert(newsBookmarks).values(bookmark).returning();
    return result;
  }

  async deleteNewsBookmark(id: number): Promise<void> {
    await db.delete(newsBookmarks).where(eq(newsBookmarks.id, id));
  }
}

export const storage = new DatabaseStorage();
