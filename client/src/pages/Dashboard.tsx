import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Calendar as CalendarIcon, Newspaper, TrendingUp, Cloud, Sun, Bell, ChevronUp, ChevronDown, CloudRain, CloudSnow, Sunrise, Sunset, Wind, Droplets, Thermometer, Eye, Gauge, MapPin } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, getDay } from "date-fns";

function CardHeader({ icon: Icon, title }: { icon: any; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="h-4 w-4 text-orange-500" />
      <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">{title}</span>
    </div>
  );
}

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
    <div className="mat p-4 h-full grid grid-rows-[1fr_auto]" data-testid="card-clock">
      <div className="grid place-items-center">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1" data-testid="text-time">
            <span className="text-8xl font-bold tracking-tight tabular-nums text-primary text-glow-blue">{format(time, "h")}</span>
            <span className="text-8xl font-bold tracking-tight text-primary text-glow-blue animate-blink leading-none">{":"}</span>
            <span className="text-8xl font-bold tracking-tight tabular-nums text-primary text-glow-blue">{format(time, "mm")}</span>
          </div>
          <div className="text-sm text-muted-foreground mt-1" data-testid="text-date">
            {format(time, "EEEE, MMMM d, yyyy")}
          </div>
        </div>
      </div>
      <div className="border-t border-border/30 pt-3">
        <div className="text-xs text-muted-foreground mb-1">{format(currentMonth, "MMMM yyyy")}</div>
        <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d, i) => (
            <div key={i} className="text-muted-foreground/50 font-medium py-0.5">{d}</div>
          ))}
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {days.map((day) => (
            <div
              key={day.toISOString()}
              className={`py-0.5 rounded-sm tabular-nums ${isToday(day) ? "bg-primary text-primary-foreground glow-blue-sm" : "text-foreground/70"}`}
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
    <div className="mat p-4 h-full flex flex-col" data-testid="card-weather">
      <CardHeader icon={Cloud} title="Weather" />
      <div className="flex-1">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-5xl font-light">{weather.temp}<span className="text-2xl">°</span></div>
            <div className="text-sm text-muted-foreground mt-1">{weather.condition}</div>
          </div>
          <div className="text-right text-sm">
            <div className="text-muted-foreground">
              <span className="text-foreground">{weather.high}°</span> / {weather.low}°
            </div>
            <div className="text-xs text-muted-foreground mt-1">Feels {weather.feelsLike}°</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div className="flex items-center gap-2">
            <Droplets className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
            <span className="text-muted-foreground">Humidity</span>
            <span className="ml-auto tabular-nums">{weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
            <span className="text-muted-foreground">Wind</span>
            <span className="ml-auto tabular-nums">{weather.wind} {weather.windDir}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
            <span className="text-muted-foreground">Pressure</span>
            <span className="ml-auto tabular-nums">{weather.pressure}"</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
            <span className="text-muted-foreground">Visibility</span>
            <span className="ml-auto tabular-nums">{weather.visibility} mi</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
            <span className="text-muted-foreground">UV Index</span>
            <span className="ml-auto tabular-nums">{weather.uvIndex}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between pt-3 mt-3 border-t border-border/30 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Sunrise className="h-3.5 w-3.5 text-amber-500/70" />
          <span>{weather.sunrise}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sunset className="h-3.5 w-3.5 text-orange-500/70" />
          <span>{weather.sunset}</span>
        </div>
      </div>
    </div>
  );
}

function RadarCard() {
  return (
    <div className="mat p-4 flex flex-col h-full" data-testid="card-radar">
      <CardHeader icon={MapPin} title="Radar" />
      <div className="flex-1 relative rounded-md bg-slate-900 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(0deg, transparent 24%, rgba(59, 130, 246, 0.08) 25%, rgba(59, 130, 246, 0.08) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.08) 75%, rgba(59, 130, 246, 0.08) 76%, transparent 77%), linear-gradient(90deg, transparent 24%, rgba(59, 130, 246, 0.08) 25%, rgba(59, 130, 246, 0.08) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.08) 75%, rgba(59, 130, 246, 0.08) 76%, transparent 77%)",
          backgroundSize: "24px 24px"
        }} />
        <div className="absolute inset-0 animate-radar-sweep" style={{ transformOrigin: "center center" }}>
          <div className="absolute top-1/2 left-1/2 -translate-y-1/2 h-[2px] origin-left bg-gradient-to-r from-primary to-primary/30" style={{ width: "71%" }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary glow-blue z-10" />
        <div className="absolute top-[15%] left-[20%] w-4 h-3 rounded-full bg-emerald-500/40 blur-[2px]" />
        <div className="absolute top-[25%] left-[35%] w-3 h-2 rounded-full bg-emerald-400/35 blur-[2px]" />
        <div className="absolute top-[10%] right-[25%] w-5 h-3 rounded-full bg-yellow-500/40 blur-[2px]" />
        <div className="absolute top-[35%] right-[15%] w-3 h-2 rounded-full bg-emerald-500/30 blur-[2px]" />
        <div className="absolute top-[20%] right-[40%] w-2 h-2 rounded-full bg-emerald-400/25 blur-[2px]" />
        <div className="absolute bottom-[25%] left-[30%] w-3 h-2 rounded-full bg-emerald-500/35 blur-[2px]" />
        <div className="absolute bottom-[15%] right-[35%] w-4 h-2 rounded-full bg-yellow-500/35 blur-[2px]" />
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
  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="mat p-4 h-full flex flex-col" data-testid="card-alarms">
      <CardHeader icon={Bell} title="Alarms" />
      <div className="flex-1 space-y-2">
        <div className="text-xs text-muted-foreground/60 mb-2">Next Alarm</div>
        {(alarms as any[]).slice(0, 4).map((alarm: any, idx: number) => (
          <div key={alarm.id} className="flex items-start gap-3" data-testid={`alarm-${alarm.id}`}>
            <div className={`px-3 py-1.5 rounded-md ${idx === 0 ? 'bg-primary/20 glow-blue-sm' : 'bg-muted/30'}`}>
              <div className={`text-2xl font-bold tabular-nums ${idx === 0 ? 'text-primary text-glow-blue-sm' : 'text-foreground'}`}>{alarm.time}</div>
            </div>
            <div className="flex-1">
              <div className="text-xs text-foreground">{alarm.label}</div>
              <div className="flex gap-0.5 mt-1">
                {[0,1,2,3,4,5,6].map(d => (
                  <span 
                    key={d} 
                    className={`text-[9px] ${alarm.daysOfWeek?.includes(d) ? "text-primary" : "text-muted-foreground/30"}`}
                  >
                    {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d].slice(0,3)}
                    {d < 6 && ","}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketsCard() {
  const indices = [
    { sym: "DJI", val: "42,840.26", change: +0.32 },
    { sym: "SPX", val: "5,930.85", change: +0.18 },
    { sym: "IXIC", val: "19,480.91", change: -0.12 },
    { sym: "RUT", val: "2,285.34", change: +0.45 },
  ];

  const stocks = [
    { sym: "NVDA", price: 187.44, change: -0.41 },
    { sym: "AAPL", price: 273.28, change: -0.18 },
    { sym: "GOOG", price: 314.53, change: +0.21 },
    { sym: "MSFT", price: 487.98, change: +0.88 },
    { sym: "AMZN", price: 227.15, change: +1.24 },
    { sym: "META", price: 612.77, change: +0.56 },
    { sym: "TSLA", price: 462.28, change: -2.31 },
    { sym: "AMD", price: 119.45, change: +1.87 },
    { sym: "INTC", price: 19.82, change: -0.95 },
    { sym: "CRM", price: 347.22, change: +0.33 },
    { sym: "ORCL", price: 172.56, change: +0.72 },
    { sym: "ADBE", price: 445.89, change: -0.28 },
    { sym: "NFLX", price: 938.12, change: +1.45 },
    { sym: "AVGO", price: 238.67, change: +0.89 },
    { sym: "CSCO", price: 59.34, change: +0.12 },
    { sym: "QCOM", price: 156.78, change: -1.02 },
    { sym: "TXN", price: 192.45, change: +0.34 },
    { sym: "IBM", price: 227.89, change: +0.67 },
    { sym: "NOW", price: 1124.56, change: +1.23 },
    { sym: "SHOP", price: 115.34, change: +2.15 },
    { sym: "UBER", price: 62.78, change: +0.98 },
    { sym: "SQ", price: 94.23, change: -0.45 },
    { sym: "PLTR", price: 80.12, change: +3.21 },
    { sym: "SNOW", price: 178.45, change: -1.56 },
  ];

  return (
    <div className="mat p-3" data-testid="card-markets">
      <div className="flex items-center gap-2 mb-2">
        <TrendingUp className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Markets</span>
        <span className="ml-auto text-[10px] text-muted-foreground tabular-nums">{format(new Date(), "h:mm a")}</span>
      </div>
      <div className="grid grid-cols-4 gap-3 mb-3 pb-2 border-b border-border/20">
        {indices.map((idx) => {
          const up = idx.change >= 0;
          return (
            <div key={idx.sym} className="text-center" data-testid={`index-${idx.sym}`}>
              <div className="text-[10px] text-muted-foreground">{idx.sym}</div>
              <div className="text-sm font-semibold tabular-nums">{idx.val}</div>
              <div className={`text-[10px] tabular-nums ${up ? "text-emerald-500" : "text-red-400"}`}>
                {up ? "+" : ""}{idx.change.toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {stocks.map((s) => {
          const up = s.change >= 0;
          return (
            <div key={s.sym} className="text-center shrink-0" data-testid={`stock-${s.sym}`}>
              <div className="flex items-center justify-center gap-1">
                <div className="w-5 h-5 rounded-full bg-muted/50 flex items-center justify-center">
                  <span className="text-[9px] font-medium">{s.sym.charAt(0)}</span>
                </div>
                <div className="text-[10px] font-medium">{s.sym}</div>
              </div>
              <div className="text-xs font-semibold tabular-nums mt-0.5">{s.price.toFixed(2)}</div>
              <div className={`text-[9px] tabular-nums ${up ? "text-emerald-500" : "text-red-400"}`}>
                {up ? "+" : ""}{s.change.toFixed(2)}%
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
    <div className="mat px-4 py-1.5 flex items-center gap-3" data-testid="card-calendar">
      <div className="flex items-center gap-1.5 text-muted-foreground shrink-0">
        <CalendarIcon className="h-3.5 w-3.5" />
        <span className="text-xs font-medium">Schedule</span>
      </div>
      <div className="flex items-center gap-4 overflow-x-auto text-xs">
        {(events as any[]).slice(0, 6).map((e: any, i: number) => (
          <div key={e.id} className="flex items-center gap-1.5 shrink-0" data-testid={`event-${e.id}`}>
            {i > 0 && <span className="text-muted-foreground/30 mr-2">•</span>}
            <span className="text-muted-foreground/60 tabular-nums">{e.date?.slice(5)}</span>
            <span>{e.title}</span>
            <span className="text-muted-foreground/40">{e.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForecastCard() {
  const forecast = [
    { day: "Today", date: "Dec 28", high: 72, low: 62, icon: "cloud", cond: "Partly Cloudy", wind: 0, precip: "8mph", humid: "T10" }, 
    { day: "Dec 29", date: "", high: 75, low: 60, icon: "sun", cond: "Sunny", wind: 0, precip: "8mph", humid: "T10" },
    { day: "Dec 30", date: "", high: 72, low: 58, icon: "cloud", cond: "Clouds", wind: 0, precip: "8mph", humid: "T10" }, 
  ];
  
  const getIcon = (i: string) => {
    const cls = "h-5 w-5";
    if (i === "sun") return <Sun className={`${cls} text-amber-400`} />;
    if (i === "rain") return <CloudRain className={`${cls} text-blue-400`} />;
    if (i === "snow") return <CloudSnow className={`${cls} text-blue-200`} />;
    return <Cloud className={`${cls} text-muted-foreground/50`} />;
  };

  return (
    <div className="mat p-3" data-testid="card-forecast">
      <div className="flex items-center gap-2 mb-2">
        <Thermometer className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">10-Day Forecast</span>
        <span className="ml-auto text-[10px] text-muted-foreground">San Francisco</span>
      </div>
      <div className="flex gap-4">
        {forecast.map((d, i) => (
          <div key={i} className="flex-1 text-center" data-testid={`forecast-${i}`}>
            <div className="text-xs text-muted-foreground">{d.day}</div>
            {d.date && <div className="text-[10px] text-muted-foreground/60">{d.date}</div>}
            <div className="flex justify-center my-2">{getIcon(d.icon)}</div>
            <div className="text-xs text-muted-foreground/60">{d.cond}</div>
            <div className="flex justify-center gap-1 mt-1">
              <span className="text-sm font-medium tabular-nums">{d.high}°</span>
              <span className="text-sm text-muted-foreground/50 tabular-nums">{d.low}°</span>
            </div>
            <div className="text-[10px] text-muted-foreground/40 mt-1">
              <span className="text-primary/60">{d.wind}%</span>
              <span className="mx-1">{d.precip}</span>
              <span>{d.humid}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsCard() {
  const headlines = [
    { category: "ECONOMY", time: "2h ago", title: "Federal Reserve signals potential rate cuts in early 2025", source: "" },
    { category: "TECH", time: "3h ago", title: "Tech giants report strong Q4 earnings amid AI boom", source: "" },
    { category: "ENERGY", time: "4h ago", title: "Oil prices stabilize as OPEC+ maintains production", source: "Bloomberg" },
  ];

  const categoryColors: Record<string, string> = {
    ECONOMY: "bg-emerald-500/20 text-emerald-400",
    TECH: "bg-blue-500/20 text-blue-400",
    ENERGY: "bg-amber-500/20 text-amber-400",
  };

  return (
    <div className="mat p-3" data-testid="card-news">
      <div className="flex items-center gap-2 mb-2">
        <Newspaper className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Headlines</span>
        <span className="ml-auto text-[10px] text-muted-foreground/60">Updated just now</span>
      </div>
      <div className="flex gap-3">
        {headlines.map((n, i) => (
          <div key={i} className="flex-1" data-testid={`news-${i}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${categoryColors[n.category] || 'bg-muted text-muted-foreground'}`}>
                {n.category}
              </span>
              <span className="text-[10px] text-muted-foreground/50">{n.time}</span>
            </div>
            <div className="text-xs leading-tight">{n.title}</div>
            {n.source && <div className="text-[10px] text-muted-foreground/40 mt-1">{n.source}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between mb-3 pb-3 border-b border-border/20">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/20">
          <span className="text-primary font-bold text-lg">N</span>
        </div>
        <div className="flex items-baseline gap-2">
          <h1 className="text-lg font-medium tracking-tight">
            <span className="text-foreground">Nightly</span>
            <span className="text-primary">Dash</span>
          </h1>
          <span className="text-[10px] text-muted-foreground/50">v0.78</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-muted-foreground hover:text-foreground" data-testid="button-settings">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
        <div className="flex items-center gap-2 bg-muted/30 rounded-full p-1">
          <button className="w-6 h-6 rounded-full bg-muted flex items-center justify-center" data-testid="button-theme-light">
            <Sun className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
          <button className="w-6 h-6 rounded-full bg-primary glow-blue-sm flex items-center justify-center" data-testid="button-theme-dark">
            <svg className="w-3.5 h-3.5 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Sun className="w-3.5 h-3.5 text-muted-foreground/50" />
          <div className="w-20 h-1.5 bg-muted/50 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full glow-blue-sm" style={{ width: "100%" }} />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">100%</span>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-4">
      <Header />
      <div className="flex flex-col gap-3">
        {/* Row 1: Time/Calendar | Alarms | Weather | Radar */}
        <div className="grid grid-cols-6 gap-3" style={{ height: "22rem" }}>
          <div className="col-span-2">
            <TimeCard />
          </div>
          <div className="col-span-1">
            <AlarmsCard />
          </div>
          <div className="col-span-1">
            <WeatherCard />
          </div>
          <div className="col-span-2">
            <RadarCard />
          </div>
        </div>
        
        {/* Row 2: Markets | 10-Day Forecast | Headlines */}
        <div className="grid grid-cols-6 gap-3">
          <div className="col-span-2">
            <MarketsCard />
          </div>
          <div className="col-span-2">
            <ForecastCard />
          </div>
          <div className="col-span-2">
            <NewsCard />
          </div>
        </div>
      </div>
    </div>
  );
}
