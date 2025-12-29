import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingWidgets = await storage.getWidgets();
  if (existingWidgets.length === 0) {
    await storage.createWidget({
      title: "Active Users",
      type: "stats",
      content: { value: "1,234", change: "+12%" },
      isVisible: true,
    });
    await storage.createWidget({
      title: "Revenue",
      type: "chart",
      content: { data: [{ name: 'Jan', value: 400 }, { name: 'Feb', value: 300 }, { name: 'Mar', value: 600 }] },
      isVisible: true,
    });
    await storage.createWidget({
      title: "Recent Activity",
      type: "list",
      content: { items: ["User signup", "New order #123", "Server reboot"] },
      isVisible: true,
    });
    await storage.createWidget({
      title: "System Status",
      type: "stats",
      content: { value: "Operational", status: "good" },
      isVisible: true,
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  seedDatabase().catch(console.error);

  app.get(api.widgets.list.path, async (req, res) => {
    const widgets = await storage.getWidgets();
    res.json(widgets);
  });

  app.post(api.widgets.create.path, async (req, res) => {
    try {
      const input = api.widgets.create.input.parse(req.body);
      const widget = await storage.createWidget(input);
      res.status(201).json(widget);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.put(api.widgets.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.widgets.update.input.parse(req.body);
      const widget = await storage.updateWidget(id, input);
      if (!widget) {
        return res.status(404).json({ message: "Widget not found" });
      }
      res.json(widget);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.delete(api.widgets.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteWidget(id);
    res.status(204).send();
  });

  return httpServer;
}
