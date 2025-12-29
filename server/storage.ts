import { db } from "./db";
import { users, widgets, type User, type InsertUser, type Widget, type InsertWidget } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getWidgets(): Promise<Widget[]>;
  createWidget(widget: InsertWidget): Promise<Widget>;
  updateWidget(id: number, widget: Partial<InsertWidget>): Promise<Widget | undefined>;
  deleteWidget(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getWidgets(): Promise<Widget[]> {
    return await db.select().from(widgets).orderBy(widgets.order);
  }

  async createWidget(insertWidget: InsertWidget): Promise<Widget> {
    const [widget] = await db.insert(widgets).values(insertWidget).returning();
    return widget;
  }

  async updateWidget(id: number, update: Partial<InsertWidget>): Promise<Widget | undefined> {
    const [widget] = await db.update(widgets)
      .set(update)
      .where(eq(widgets.id, id))
      .returning();
    return widget;
  }

  async deleteWidget(id: number): Promise<void> {
    await db.delete(widgets).where(eq(widgets.id, id));
  }
}

export const storage = new DatabaseStorage();
