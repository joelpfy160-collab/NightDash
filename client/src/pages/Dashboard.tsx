import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Calendar as CalendarIcon, Newspaper, TrendingUp, Cloud, Sun, Bell, ChevronUp, ChevronDown, CloudRain, CloudSnow, Sunrise, Sunset, Wind, Droplets } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, getDay } from "date-fns";

function TimeCard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDay = getDay(monthStart);

  return (
    <div className="mat p-4" data-testid="card-clock">
      <div className="text-center mb-3">
        <div className="text-8xl font-bold text-primary tracking-tight" data-testid="text-time">
          {format(time, "h:mm")}
          <span className="text-4xl ml-1">{format(time, "ss")}</span>
          <span className="text-3xl ml-2 text-muted-foreground">{format(time, "a")}</span>
        </div>
        <div className="text-base text-muted-foreground mt-1" data-testid="text-date">
          {format(time, "EEEE, MMMM d, yyyy")}
        </div>
      </div>
      <div className="text-xs">
        <div className="text-center font-medium text-primary mb-1">{format(currentMonth, "MMMM yyyy")}</div>
        <div className="grid grid-cols-7 gap-0.5 text-center">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} className="text-muted-foreground font-medium py-0.5">{d}</div>
          ))}
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {days.map((day) => (
            <div
              key={day.toISOString()}
              className={`py-0.5 rounded ${isToday(day) ? "bg-primary text-primary-foreground font-bold" : "text-foreground/80"}`}
            >
              {format(day, "d")}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WeatherCard() {
  const weather = { 
    temp: 72, high: 78, low: 62, feelsLike: 70, condition: "Partly Cloudy", 
    humidity: 45, wind: 8, windDir: "NW", pressure: 30.12, visibility: 10,
    dewPoint: 52, uvIndex: 4, sunrise: "6:45 AM", sunset: "5:32 PM"
  };

  return (
    <div className="mat p-3 h-full" data-testid="card-weather">
      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-primary/30">
        <Sun className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Weather</span>
      </div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-4xl font-bold">{weather.temp}°</div>
          <div className="text-xs text-muted-foreground">{weather.condition}</div>
          <div className="text-xs text-muted-foreground">Feels like {weather.feelsLike}°</div>
        </div>
        <div className="text-right text-xs space-y-0.5">
          <div className="font-medium">H:{weather.high}° L:{weather.low}°</div>
          <div className="flex items-center justify-end gap-1 text-muted-foreground">
            <Droplets className="h-3 w-3" />{weather.humidity}%
          </div>
          <div className="flex items-center justify-end gap-1 text-muted-foreground">
            <Wind className="h-3 w-3" />{weather.wind} mph {weather.windDir}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs border-t border-border/50 pt-2 mb-2">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Pressure</span>
          <span>{weather.pressure} in</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Visibility</span>
          <span>{weather.visibility} mi</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Dew Point</span>
          <span>{weather.dewPoint}°</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">UV Index</span>
          <span>{weather.uvIndex}</span>
        </div>
      </div>
      <div className="flex justify-between pt-2 border-t border-border/50 text-xs">
        <div className="flex items-center gap-1"><Sunrise className="h-3 w-3 text-orange-400" />{weather.sunrise}</div>
        <div className="flex items-center gap-1"><Sunset className="h-3 w-3 text-orange-500" />{weather.sunset}</div>
      </div>
    </div>
  );
}

function RadarCard() {
  return (
    <div className="mat p-3 flex flex-col h-full" data-testid="card-radar">
      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-primary/30">
        <div className="h-4 w-4 rounded-full bg-primary/30 flex items-center justify-center">
          <div className="h-2 w-2 rounded-full bg-primary" />
        </div>
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Weather Radar</span>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full aspect-square max-w-[160px]">
          {/* Radar circles */}
          <div className="absolute inset-0 rounded-full border border-primary/20" />
          <div className="absolute inset-[12%] rounded-full border border-primary/30" />
          <div className="absolute inset-[24%] rounded-full border border-primary/40" />
          <div className="absolute inset-[36%] rounded-full border border-primary/50" />
          {/* Center dot - user location */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
          </div>
          {/* Spinning sweep */}
          <div 
            className="absolute inset-0 origin-center animate-spin"
            style={{ animationDuration: "4s" }}
          >
            <div 
              className="absolute top-1/2 left-1/2 w-1/2 h-1 origin-left"
              style={{
                background: "linear-gradient(90deg, hsl(217 91% 60%) 0%, transparent 100%)",
                transform: "translateY(-50%)",
              }}
            />
          </div>
          {/* Weather blips - rain/storm cells */}
          <div className="absolute top-[15%] right-[20%] w-3 h-3 rounded-full bg-green-500/80 animate-pulse" />
          <div className="absolute bottom-[25%] left-[15%] w-2.5 h-2.5 rounded-full bg-yellow-500/80 animate-pulse" style={{ animationDelay: "0.5s" }} />
          <div className="absolute top-[40%] left-[20%] w-2 h-2 rounded-full bg-green-400/60 animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-[20%] right-[25%] w-2.5 h-2.5 rounded-full bg-orange-500/70 animate-pulse" style={{ animationDelay: "0.3s" }} />
        </div>
      </div>
      <div className="text-xs text-center mt-2">
        <div className="text-green-400 font-medium">Light Rain Nearby</div>
        <div className="text-muted-foreground">25 mi radius</div>
      </div>
    </div>
  );
}

function AlarmsCard() {
  const { data: alarms = [] } = useQuery({ queryKey: ["/api/alarms"] });
  const toggleAlarm = useMutation({
    mutationFn: async ({ id, isEnabled }: { id: number; isEnabled: boolean }) => {
      await apiRequest("PUT", `/api/alarms/${id}`, { isEnabled });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/alarms"] }),
  });
  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="mat p-3" data-testid="card-alarms">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-primary/30">
        <Bell className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Alarms</span>
      </div>
      <div className="space-y-2">
        {(alarms as any[]).slice(0, 3).map((alarm: any) => (
          <div key={alarm.id} className="flex justify-between items-center" data-testid={`alarm-${alarm.id}`}>
            <div>
              <div className="text-lg font-bold leading-none">{alarm.time}</div>
              <div className="text-xs text-muted-foreground">{alarm.label}</div>
              <div className="flex gap-0.5 mt-0.5">
                {[0,1,2,3,4,5,6].map(d => (
                  <span key={d} className={`text-[9px] w-3 text-center ${alarm.daysOfWeek?.includes(d) ? "text-primary font-bold" : "text-muted-foreground/50"}`}>
                    {dayNames[d]}
                  </span>
                ))}
              </div>
            </div>
            <Switch
              checked={alarm.isEnabled}
              onCheckedChange={(checked) => toggleAlarm.mutate({ id: alarm.id, isEnabled: checked })}
              className="scale-75"
              data-testid={`switch-alarm-${alarm.id}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function StocksCard() {
  const { data: stocks = [] } = useQuery({ queryKey: ["/api/stocks"], refetchInterval: 30000 });
  const prices: Record<string, { price: number; change: number }> = {
    AAPL: { price: 193.42, change: 1.23 }, GOOGL: { price: 141.80, change: -0.45 },
    MSFT: { price: 376.17, change: 2.10 }, TSLA: { price: 248.50, change: -3.20 },
  };

  return (
    <div className="mat p-3" data-testid="card-stocks">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-primary/30">
        <TrendingUp className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Stocks</span>
      </div>
      <div className="space-y-1.5">
        {(stocks as any[]).map((s: any) => {
          const p = prices[s.symbol] || { price: 0, change: 0 };
          const up = p.change >= 0;
          return (
            <div key={s.id} className="flex justify-between items-center text-sm" data-testid={`stock-${s.symbol}`}>
              <div>
                <span className="font-bold">{s.symbol}</span>
                <span className="text-xs text-muted-foreground ml-1">{s.name?.split(" ")[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">${p.price.toFixed(2)}</span>
                <span className={`text-xs flex items-center ${up ? "text-green-500" : "text-red-500"}`}>
                  {up ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  {Math.abs(p.change).toFixed(2)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CalendarCard() {
  const { data: events = [] } = useQuery({ queryKey: ["/api/calendar"], refetchInterval: 60000 });

  return (
    <div className="mat p-3" data-testid="card-calendar">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-primary/30">
        <CalendarIcon className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Upcoming</span>
      </div>
      <div className="space-y-1.5">
        {(events as any[]).slice(0, 4).map((e: any) => (
          <div key={e.id} className="flex justify-between text-sm" data-testid={`event-${e.id}`}>
            <div className="truncate flex-1">
              <span className="font-medium">{e.title}</span>
              {e.description && <span className="text-xs text-muted-foreground ml-1">- {e.description}</span>}
            </div>
            <div className="text-xs text-muted-foreground whitespace-nowrap ml-2">
              {e.date?.slice(5)} {e.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForecastCard() {
  const forecast = [
    { day: "Mon", high: 78, low: 62, icon: "sun" }, { day: "Tue", high: 75, low: 60, icon: "cloud" },
    { day: "Wed", high: 72, low: 58, icon: "rain" }, { day: "Thu", high: 70, low: 55, icon: "cloud" },
    { day: "Fri", high: 73, low: 57, icon: "sun" }, { day: "Sat", high: 76, low: 60, icon: "sun" },
    { day: "Sun", high: 79, low: 63, icon: "sun" }, { day: "Mon", high: 80, low: 64, icon: "snow" },
    { day: "Tue", high: 77, low: 61, icon: "cloud" }, { day: "Wed", high: 74, low: 58, icon: "rain" },
  ];
  const getIcon = (i: string) => {
    if (i === "sun") return <Sun className="h-5 w-5 text-yellow-400" />;
    if (i === "rain") return <CloudRain className="h-5 w-5 text-blue-400" />;
    if (i === "snow") return <CloudSnow className="h-5 w-5 text-blue-200" />;
    return <Cloud className="h-5 w-5 text-gray-400" />;
  };

  return (
    <div className="mat p-3" data-testid="card-forecast">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-primary/30">
        <Cloud className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">10-Day Forecast</span>
      </div>
      <div className="flex gap-1 overflow-x-auto">
        {forecast.map((d, i) => (
          <div key={i} className="flex flex-col items-center min-w-[48px] p-1.5 rounded bg-secondary/50" data-testid={`forecast-${i}`}>
            <div className="text-xs font-medium">{d.day}</div>
            <div className="my-1">{getIcon(d.icon)}</div>
            <div className="text-xs font-bold">{d.high}°</div>
            <div className="text-[10px] text-muted-foreground">{d.low}°</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsCard() {
  const news = [
    { id: 1, source: "Reuters", title: "Tech stocks rally as AI investments surge", text: "Major technology companies saw significant gains today as investors continue to pour money into artificial intelligence initiatives." },
    { id: 2, source: "Bloomberg", title: "Federal Reserve signals potential rate cut", text: "Fed officials indicated they may begin easing monetary policy in the coming months as inflation shows signs of cooling." },
    { id: 3, source: "AP", title: "Renewable energy breakthrough announced", text: "Scientists have developed a new solar cell technology that could dramatically reduce the cost of clean energy production." },
    { id: 4, source: "CNBC", title: "Global markets show mixed performance", text: "Asian markets closed higher while European indexes struggled amid ongoing geopolitical concerns." },
    { id: 5, source: "WSJ", title: "Major merger announced in healthcare", text: "Two pharmaceutical giants have agreed to combine in a deal valued at over $50 billion." },
  ];

  return (
    <div className="mat p-3" data-testid="card-news">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-primary/30">
        <Newspaper className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Headlines</span>
      </div>
      <div className="space-y-2">
        {news.map((n) => (
          <div key={n.id} className="grid grid-cols-[60px_1fr_2fr] gap-2 text-sm border-b border-border/30 pb-2 last:border-0" data-testid={`news-${n.id}`}>
            <div className="text-xs text-primary font-medium">{n.source}</div>
            <div className="font-medium leading-tight">{n.title}</div>
            <div className="text-xs text-muted-foreground leading-tight line-clamp-2">{n.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary via-blue-500 to-cyan-400 animate-pulse" style={{ animationDuration: "3s" }} />
        <div className="absolute inset-0.5 rounded-xl bg-background flex items-center justify-center">
          <div className="relative">
            <div className="h-6 w-6 rounded-full border-2 border-primary" />
            <div className="absolute top-0.5 right-0 h-5 w-5 rounded-full bg-background" />
            <div className="absolute bottom-1 left-1 h-1 w-1 rounded-full bg-primary" />
            <div className="absolute top-2 left-0.5 h-0.5 w-0.5 rounded-full bg-primary/70" />
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-foreground">Night</span>
          <span className="text-primary">Dash</span>
        </h1>
        <p className="text-xs text-muted-foreground">Your ambient information display</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-3">
      <Header />
      <div className="grid grid-cols-5 gap-3">
        {/* Row 1: Time/Calendar (2 cols) | Weather | Alarms | Radar */}
        <div className="col-span-2">
          <TimeCard />
        </div>
        <WeatherCard />
        <AlarmsCard />
        <RadarCard />
        
        {/* Row 2: Forecast (full width) */}
        <div className="col-span-5">
          <ForecastCard />
        </div>
        
        {/* Row 3: Stocks | News (4 cols) */}
        <StocksCard />
        <div className="col-span-4">
          <NewsCard />
        </div>
        
        {/* Row 4: Calendar Events (full width) */}
        <div className="col-span-5">
          <CalendarCard />
        </div>
      </div>
    </div>
  );
}
