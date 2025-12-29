import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Clock, Calendar, Newspaper, TrendingUp, Cloud, Sun, Bell, ChevronUp, ChevronDown, CloudRain } from "lucide-react";
import { format } from "date-fns";

function ClockCard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="col-span-2 bg-card/80 backdrop-blur" data-testid="card-clock">
      <CardContent className="flex flex-col items-center justify-center py-8">
        <div className="text-6xl md:text-7xl font-bold tracking-tight" data-testid="text-time">
          {format(time, "HH:mm:ss")}
        </div>
        <div className="text-xl text-muted-foreground mt-2" data-testid="text-date">
          {format(time, "EEEE, MMMM d, yyyy")}
        </div>
      </CardContent>
    </Card>
  );
}

function CalendarCard() {
  const { data: events = [], isLoading } = useQuery({
    queryKey: ["/api/calendar"],
    refetchInterval: 60000,
  });

  return (
    <Card className="bg-card/80 backdrop-blur" data-testid="card-calendar">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Calendar className="h-5 w-5 text-primary" />
        <CardTitle className="text-lg">Upcoming Events</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : events.length === 0 ? (
          <div className="text-muted-foreground">No upcoming events</div>
        ) : (
          <div className="space-y-3">
            {(events as any[]).slice(0, 5).map((event: any) => (
              <div key={event.id} className="flex justify-between items-start border-b border-border/50 pb-2 last:border-0" data-testid={`event-${event.id}`}>
                <div>
                  <div className="font-medium">{event.title}</div>
                  <div className="text-sm text-muted-foreground">{event.description}</div>
                </div>
                <div className="text-sm text-muted-foreground text-right">
                  <div>{event.date}</div>
                  {event.time && <div>{event.time}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function NewsCard() {
  const mockNews = [
    { id: 1, title: "Tech stocks rally as AI investments surge", source: "Reuters", time: "2h ago" },
    { id: 2, title: "Federal Reserve signals potential rate cut in 2025", source: "Bloomberg", time: "3h ago" },
    { id: 3, title: "New renewable energy breakthrough announced", source: "AP", time: "4h ago" },
    { id: 4, title: "Global markets show mixed performance", source: "CNBC", time: "5h ago" },
    { id: 5, title: "Major tech company announces new product line", source: "TechCrunch", time: "6h ago" },
  ];

  return (
    <Card className="row-span-2 bg-card/80 backdrop-blur" data-testid="card-news">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Newspaper className="h-5 w-5 text-primary" />
        <CardTitle className="text-lg">Headlines</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockNews.map((item) => (
            <div key={item.id} className="border-b border-border/50 pb-3 last:border-0" data-testid={`news-${item.id}`}>
              <div className="font-medium leading-tight">{item.title}</div>
              <div className="flex justify-between text-sm text-muted-foreground mt-1">
                <span>{item.source}</span>
                <span>{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function StocksCard() {
  const { data: stocks = [], isLoading } = useQuery({
    queryKey: ["/api/stocks"],
    refetchInterval: 30000,
  });

  const mockPrices: Record<string, { price: number; change: number }> = {
    AAPL: { price: 193.42, change: 1.23 },
    GOOGL: { price: 141.80, change: -0.45 },
    MSFT: { price: 376.17, change: 2.10 },
    TSLA: { price: 248.50, change: -3.20 },
  };

  return (
    <Card className="bg-card/80 backdrop-blur" data-testid="card-stocks">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <TrendingUp className="h-5 w-5 text-primary" />
        <CardTitle className="text-lg">Stock Watchlist</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : (stocks as any[]).length === 0 ? (
          <div className="text-muted-foreground">No stocks in watchlist</div>
        ) : (
          <div className="space-y-3">
            {(stocks as any[]).map((stock: any) => {
              const priceData = mockPrices[stock.symbol] || { price: 0, change: 0 };
              const isPositive = priceData.change >= 0;
              return (
                <div key={stock.id} className="flex justify-between items-center" data-testid={`stock-${stock.symbol}`}>
                  <div>
                    <div className="font-bold">{stock.symbol}</div>
                    <div className="text-sm text-muted-foreground">{stock.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${priceData.price.toFixed(2)}</div>
                    <div className={`text-sm flex items-center justify-end gap-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                      {isPositive ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      {Math.abs(priceData.change).toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function WeatherTodayCard() {
  const mockWeather = {
    temp: 72,
    condition: "Partly Cloudy",
    high: 78,
    low: 62,
    humidity: 45,
    wind: 8,
  };

  return (
    <Card className="bg-card/80 backdrop-blur" data-testid="card-weather-today">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Sun className="h-5 w-5 text-yellow-500" />
        <CardTitle className="text-lg">Today's Weather</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-5xl font-bold">{mockWeather.temp}°</div>
            <div className="text-muted-foreground">{mockWeather.condition}</div>
          </div>
          <div className="text-right text-sm">
            <div>H: {mockWeather.high}° L: {mockWeather.low}°</div>
            <div className="text-muted-foreground">Humidity: {mockWeather.humidity}%</div>
            <div className="text-muted-foreground">Wind: {mockWeather.wind} mph</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function WeatherForecastCard() {
  const mockForecast = [
    { day: "Mon", high: 78, low: 62, icon: "sun" },
    { day: "Tue", high: 75, low: 60, icon: "cloud" },
    { day: "Wed", high: 72, low: 58, icon: "rain" },
    { day: "Thu", high: 70, low: 55, icon: "cloud" },
    { day: "Fri", high: 73, low: 57, icon: "sun" },
    { day: "Sat", high: 76, low: 60, icon: "sun" },
    { day: "Sun", high: 79, low: 63, icon: "sun" },
    { day: "Mon", high: 80, low: 64, icon: "sun" },
    { day: "Tue", high: 77, low: 61, icon: "cloud" },
    { day: "Wed", high: 74, low: 58, icon: "rain" },
  ];

  const getIcon = (icon: string) => {
    switch (icon) {
      case "sun": return <Sun className="h-6 w-6 text-yellow-500" />;
      case "rain": return <CloudRain className="h-6 w-6 text-blue-400" />;
      default: return <Cloud className="h-6 w-6 text-gray-400" />;
    }
  };

  return (
    <Card className="col-span-2 bg-card/80 backdrop-blur" data-testid="card-weather-forecast">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Cloud className="h-5 w-5 text-primary" />
        <CardTitle className="text-lg">10-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {mockForecast.map((day, index) => (
            <div key={index} className="flex flex-col items-center min-w-[60px] p-2 rounded-md bg-muted/50" data-testid={`forecast-${index}`}>
              <div className="text-sm font-medium">{day.day}</div>
              <div className="my-2">{getIcon(day.icon)}</div>
              <div className="text-sm font-medium">{day.high}°</div>
              <div className="text-xs text-muted-foreground">{day.low}°</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AlarmsCard() {
  const { data: alarms = [], isLoading } = useQuery({
    queryKey: ["/api/alarms"],
  });

  const toggleAlarm = useMutation({
    mutationFn: async ({ id, isEnabled }: { id: number; isEnabled: boolean }) => {
      await apiRequest("PUT", `/api/alarms/${id}`, { isEnabled });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alarms"] });
    },
  });

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <Card className="bg-card/80 backdrop-blur" data-testid="card-alarms">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Bell className="h-5 w-5 text-primary" />
        <CardTitle className="text-lg">Alarms</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : (alarms as any[]).length === 0 ? (
          <div className="text-muted-foreground">No alarms set</div>
        ) : (
          <div className="space-y-4">
            {(alarms as any[]).map((alarm: any) => (
              <div key={alarm.id} className="flex justify-between items-center" data-testid={`alarm-${alarm.id}`}>
                <div>
                  <div className="text-2xl font-bold">{alarm.time}</div>
                  <div className="text-sm text-muted-foreground">{alarm.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {alarm.daysOfWeek?.map((d: number) => dayNames[d]).join(", ")}
                  </div>
                </div>
                <Switch
                  checked={alarm.isEnabled}
                  onCheckedChange={(checked) => toggleAlarm.mutate({ id: alarm.id, isEnabled: checked })}
                  data-testid={`switch-alarm-${alarm.id}`}
                />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <header className="mb-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
          <Clock className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold" data-testid="text-title">
          Nightly<span className="text-primary">Dash</span>
        </h1>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-min">
        <ClockCard />
        <WeatherTodayCard />
        <AlarmsCard />
        <CalendarCard />
        <NewsCard />
        <StocksCard />
        <WeatherForecastCard />
      </div>
    </div>
  );
}
