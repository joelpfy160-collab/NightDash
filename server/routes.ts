import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingAlarms = await storage.getAlarms();
  if (existingAlarms.length === 0) {
    await storage.createAlarm({ time: "06:30", label: "Wake Up", isEnabled: true, daysOfWeek: [1, 2, 3, 4, 5] });
    await storage.createAlarm({ time: "08:00", label: "Gym", isEnabled: true, daysOfWeek: [1, 3, 5] });
    await storage.createAlarm({ time: "09:00", label: "Standup", isEnabled: true, daysOfWeek: [1, 2, 3, 4, 5] });
  }

  const existingStocks = await storage.getStocks();
  if (existingStocks.length === 0) {
    await storage.createStock({ symbol: "AAPL", name: "Apple Inc." });
    await storage.createStock({ symbol: "GOOGL", name: "Alphabet Inc." });
    await storage.createStock({ symbol: "MSFT", name: "Microsoft Corporation" });
    await storage.createStock({ symbol: "TSLA", name: "Tesla Inc." });
  }

  const existingEvents = await storage.getCalendarEvents();
  if (existingEvents.length === 0) {
    await storage.createCalendarEvent({ title: "Team Standup", date: "2024-12-30", time: "10:00", description: "Daily team sync" });
    await storage.createCalendarEvent({ title: "New Year's Eve", date: "2024-12-31", time: "20:00", description: "Celebration" });
    await storage.createCalendarEvent({ title: "Project Review", date: "2025-01-02", time: "14:00", description: "Q4 review meeting" });
  }

  const existingNews = await storage.getNewsBookmarks();
  if (existingNews.length === 0) {
    const newsArticles = [
      { title: "Markets Rally as Fed Signals Rate Cuts Ahead", source: "Reuters", url: "https://reuters.com/1" },
      { title: "Tech Giants Report Record Quarterly Earnings", source: "Bloomberg", url: "https://bloomberg.com/2" },
      { title: "Congress Passes Bipartisan Infrastructure Bill", source: "Fox News", url: "https://foxnews.com/3" },
      { title: "New Climate Agreement Reached at Global Summit", source: "AP News", url: "https://apnews.com/4" },
      { title: "Major Breakthrough in Cancer Research Announced", source: "CNN", url: "https://cnn.com/5" },
      { title: "Housing Market Shows Signs of Stabilization", source: "Wall Street Journal", url: "https://wsj.com/6" },
      { title: "Unemployment Rate Drops to Historic Low", source: "Fox News", url: "https://foxnews.com/7" },
      { title: "Electric Vehicle Sales Surge Past Expectations", source: "CNBC", url: "https://cnbc.com/8" },
      { title: "Supreme Court Rules on Landmark Privacy Case", source: "Reuters", url: "https://reuters.com/9" },
      { title: "International Trade Deal Boosts Economic Outlook", source: "Bloomberg", url: "https://bloomberg.com/10" },
      { title: "New Space Mission Launches Successfully", source: "Fox News", url: "https://foxnews.com/11" },
      { title: "Banking Sector Reports Strong Q4 Performance", source: "Financial Times", url: "https://ft.com/12" },
      { title: "Healthcare Reform Bill Gains Momentum", source: "AP News", url: "https://apnews.com/13" },
      { title: "Renewable Energy Investment Hits Record High", source: "CNN", url: "https://cnn.com/14" },
      { title: "Consumer Confidence Index Rises Sharply", source: "Wall Street Journal", url: "https://wsj.com/15" },
      { title: "Major Merger Announced in Telecom Industry", source: "CNBC", url: "https://cnbc.com/16" },
      { title: "Education Funding Increase Approved by Senate", source: "Fox News", url: "https://foxnews.com/17" },
      { title: "Global Supply Chain Issues Show Improvement", source: "Reuters", url: "https://reuters.com/18" },
      { title: "New Cybersecurity Measures Implemented Nationwide", source: "Bloomberg", url: "https://bloomberg.com/19" },
      { title: "Small Business Optimism Index Reaches Peak", source: "Fox News", url: "https://foxnews.com/20" },
      { title: "Transportation Infrastructure Gets Major Upgrade", source: "AP News", url: "https://apnews.com/21" },
      { title: "Manufacturing Output Exceeds Forecasts", source: "Financial Times", url: "https://ft.com/22" },
      { title: "New Immigration Policy Takes Effect Today", source: "CNN", url: "https://cnn.com/23" },
      { title: "Tech Startup Valuations Continue to Climb", source: "Wall Street Journal", url: "https://wsj.com/24" },
      { title: "Federal Reserve Chair Delivers Economic Update", source: "Fox News", url: "https://foxnews.com/25" },
    ];
    for (const article of newsArticles) {
      await storage.createNewsBookmark(article);
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  seedDatabase().catch(console.error);

  // Alarms
  app.get(api.alarms.list.path, async (req, res) => {
    const alarms = await storage.getAlarms();
    res.json(alarms);
  });

  app.post(api.alarms.create.path, async (req, res) => {
    try {
      const input = api.alarms.create.input.parse(req.body);
      const alarm = await storage.createAlarm(input);
      res.status(201).json(alarm);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.put(api.alarms.update.path, async (req, res) => {
    const id = parseInt(req.params.id);
    const input = api.alarms.update.input.parse(req.body);
    const alarm = await storage.updateAlarm(id, input);
    if (!alarm) return res.status(404).json({ message: "Alarm not found" });
    res.json(alarm);
  });

  app.patch("/api/alarms/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const updates = req.body;
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }
    const alarm = await storage.updateAlarm(id, updates);
    if (!alarm) return res.status(404).json({ message: "Alarm not found" });
    res.json(alarm);
  });

  app.delete(api.alarms.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteAlarm(id);
    res.status(204).send();
  });

  // Stocks
  app.get(api.stocks.list.path, async (req, res) => {
    const stocks = await storage.getStocks();
    res.json(stocks);
  });

  app.post(api.stocks.create.path, async (req, res) => {
    try {
      const input = api.stocks.create.input.parse(req.body);
      const stock = await storage.createStock(input);
      res.status(201).json(stock);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.delete(api.stocks.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteStock(id);
    res.status(204).send();
  });

  // Calendar
  app.get(api.calendar.list.path, async (req, res) => {
    const events = await storage.getCalendarEvents();
    res.json(events);
  });

  app.post(api.calendar.create.path, async (req, res) => {
    try {
      const input = api.calendar.create.input.parse(req.body);
      const event = await storage.createCalendarEvent(input);
      res.status(201).json(event);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.delete(api.calendar.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteCalendarEvent(id);
    res.status(204).send();
  });

  // News Bookmarks
  app.get(api.newsBookmarks.list.path, async (req, res) => {
    const bookmarks = await storage.getNewsBookmarks();
    res.json(bookmarks);
  });

  // Live News from NewsAPI
  app.get("/api/news/live", async (req, res) => {
    try {
      const apiKey = process.env.NEWS_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ message: "NEWS_API_KEY not configured" });
      }
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?country=us&pageSize=30&apiKey=${apiKey}`
      );
      const data = await response.json();
      if (data.status !== "ok") {
        return res.status(500).json({ message: data.message || "News API error" });
      }
      const articles = data.articles.map((a: any) => ({
        title: a.title,
        source: a.source?.name || "Unknown",
        url: a.url,
        publishedAt: a.publishedAt,
        category: getCategoryFromSource(a.source?.name),
      }));
      res.json(articles);
    } catch (err) {
      console.error("News API error:", err);
      res.status(500).json({ message: "Failed to fetch news" });
    }
  });

  function getCategoryFromSource(source: string): string {
    const categories: Record<string, string> = {
      "CNN": "POLITICS",
      "Fox News": "POLITICS",
      "Reuters": "ECONOMY",
      "Bloomberg": "ECONOMY",
      "CNBC": "ECONOMY",
      "Wall Street Journal": "ECONOMY",
      "TechCrunch": "TECH",
      "The Verge": "TECH",
      "Ars Technica": "TECH",
      "ESPN": "SPORTS",
      "BBC News": "WORLD",
      "AP News": "POLITICS",
      "NPR": "POLITICS",
    };
    return categories[source] || "NEWS";
  }

  app.post(api.newsBookmarks.create.path, async (req, res) => {
    const input = api.newsBookmarks.create.input.parse(req.body);
    const bookmark = await storage.createNewsBookmark(input);
    res.status(201).json(bookmark);
  });

  app.delete(api.newsBookmarks.delete.path, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteNewsBookmark(id);
    res.status(204).send();
  });

  // Sunrise/Sunset times based on coordinates
  app.get("/api/sun-times", async (req, res) => {
    try {
      const { lat, lng } = req.query;
      if (!lat || !lng) {
        return res.status(400).json({ message: "lat and lng required" });
      }
      const response = await fetch(
        `https://api.sunrisesunset.io/json?lat=${lat}&lng=${lng}&timezone=America/New_York&time_format=12`
      );
      const data = await response.json();
      if (data.status !== "OK") {
        return res.status(500).json({ message: "Sun times API error" });
      }
      res.json({
        sunrise: data.results.sunrise,
        sunset: data.results.sunset,
        solarNoon: data.results.solar_noon,
        dayLength: data.results.day_length,
      });
    } catch (err) {
      console.error("Sun times API error:", err);
      res.status(500).json({ message: "Failed to fetch sun times" });
    }
  });

  // Live Stock Quotes via Finnhub
  app.get("/api/stocks/live", async (req, res) => {
    try {
      const apiKey = process.env.FINNHUB_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ message: "FINNHUB_API_KEY not configured" });
      }

      const indices = ["^DJI", "^GSPC", "^IXIC", "^RUT", "^VIX", "^TNX"];
      const stocks = [
        "NVDA", "AAPL", "GOOGL", "MSFT", "AMZN", "META", "TSLA", "AMD",
        "INTC", "CRM", "ORCL", "ADBE", "NFLX", "AVGO", "CSCO", "QCOM",
        "TXN", "IBM", "NOW", "SHOP", "UBER", "SQ", "PLTR", "SNOW", "PYPL", "SPOT", "ZM"
      ];
      const symbols = [...indices, ...stocks];

      const stockNames: Record<string, string> = {
        "^DJI": "Dow Jones",
        "^GSPC": "S&P 500",
        "^IXIC": "NASDAQ",
        "^RUT": "Russell 2000",
        "^VIX": "VIX",
        "^TNX": "10Y Treasury",
        "NVDA": "NVIDIA Corporation",
        "AAPL": "Apple Inc.",
        "GOOGL": "Alphabet Inc.",
        "MSFT": "Microsoft Corporation",
        "AMZN": "Amazon.com Inc.",
        "META": "Meta Platforms Inc.",
        "TSLA": "Tesla Inc.",
        "AMD": "Advanced Micro Devices",
        "INTC": "Intel Corporation",
        "CRM": "Salesforce Inc.",
        "ORCL": "Oracle Corporation",
        "ADBE": "Adobe Inc.",
        "NFLX": "Netflix Inc.",
        "AVGO": "Broadcom Inc.",
        "CSCO": "Cisco Systems Inc.",
        "QCOM": "Qualcomm Inc.",
        "TXN": "Texas Instruments Inc.",
        "IBM": "IBM Corporation",
        "NOW": "ServiceNow Inc.",
        "SHOP": "Shopify Inc.",
        "UBER": "Uber Technologies Inc.",
        "SQ": "Block Inc.",
        "PLTR": "Palantir Technologies",
        "SNOW": "Snowflake Inc.",
        "PYPL": "PayPal Holdings Inc.",
        "SPOT": "Spotify Technology",
        "ZM": "Zoom Video Comm."
      };

      const displaySymbols: Record<string, string> = {
        "^DJI": "DJI",
        "^GSPC": "SPX",
        "^IXIC": "IXIC",
        "^RUT": "RUT",
        "^VIX": "VIX",
        "^TNX": "TNX",
      };

      const quotes = await Promise.all(
        symbols.map(async (symbol) => {
          try {
            const response = await fetch(
              `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`
            );
            const data = await response.json();
            return {
              symbol: displaySymbols[symbol] || symbol,
              name: stockNames[symbol] || symbol,
              price: data.c || 0,
              change: data.d || 0,
              changePct: data.dp || 0,
              prevClose: data.pc || 0,
              isIndex: indices.includes(symbol),
            };
          } catch {
            return { symbol: displaySymbols[symbol] || symbol, name: stockNames[symbol] || symbol, price: 0, change: 0, changePct: 0, isIndex: indices.includes(symbol) };
          }
        })
      );

      res.json(quotes);
    } catch (err) {
      console.error("Stock API error:", err);
      res.status(500).json({ message: "Failed to fetch stock data" });
    }
  });

  return httpServer;
}
