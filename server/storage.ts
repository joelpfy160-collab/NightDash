import { db } from "./db";
import { alarms, stockWatchlist, calendarEvents, newsBookmarks,
  type Alarm, type InsertAlarm, type StockWatchlistItem, type InsertStock,
  type CalendarEvent, type InsertCalendarEvent, type NewsBookmark, type InsertNewsBookmark
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getAlarms(): Promise<Alarm[]>;
  createAlarm(alarm: InsertAlarm): Promise<Alarm>;
  updateAlarm(id: number, alarm: Partial<InsertAlarm>): Promise<Alarm | undefined>;
  deleteAlarm(id: number): Promise<void>;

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
  async getAlarms(): Promise<Alarm[]> {
    return await db.select().from(alarms);
  }

  async createAlarm(alarm: InsertAlarm): Promise<Alarm> {
    const [result] = await db.insert(alarms).values(alarm).returning();
    return result;
  }

  async updateAlarm(id: number, update: Partial<InsertAlarm>): Promise<Alarm | undefined> {
    const [result] = await db.update(alarms).set(update).where(eq(alarms.id, id)).returning();
    return result;
  }

  async deleteAlarm(id: number): Promise<void> {
    await db.delete(alarms).where(eq(alarms.id, id));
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
