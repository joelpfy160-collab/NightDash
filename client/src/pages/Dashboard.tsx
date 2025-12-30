import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Calendar as CalendarIcon, Newspaper, TrendingUp, Cloud, Sun, Sunrise, Sunset, Bell, ChevronUp, ChevronDown, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Eye, Gauge, MapPin, RefreshCw, Volume2, VolumeX, Play, Pause, Square, X, Settings, Trash2, Plus } from "lucide-react";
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
            <span className="text-9xl font-bold tracking-tight tabular-nums text-primary text-glow-blue">{format(time, "h")}</span>
            <span className="text-9xl font-bold tracking-tight text-primary text-glow-blue animate-blink leading-none">{":"}</span>
            <span className="text-9xl font-bold tracking-tight tabular-nums text-primary text-glow-blue">{format(time, "mm")}</span>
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
    temp: 48, high: 54, low: 32, feelsLike: 44, condition: "Partly Cloudy", 
    humidity: 62, wind: 6, windDir: "SW", pressure: 30.24, visibility: 10,
    dewPoint: 36, uvIndex: 2
  };

  const { data: sunTimes } = useQuery({
    queryKey: ["/api/sun-times", { lat: 35.58, lng: -80.82 }],
    queryFn: async () => {
      const res = await fetch("/api/sun-times?lat=35.58&lng=-80.82");
      return res.json();
    },
    refetchInterval: 60 * 60 * 1000,
  });

  return (
    <div className="mat p-4 h-full flex flex-col overflow-hidden" data-testid="card-weather">
      <CardHeader icon={Cloud} title="Weather" />
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <div className="text-5xl font-light leading-none">{weather.temp}<span className="text-2xl align-top">°</span></div>
            <div className="text-xs text-muted-foreground mt-1">{weather.condition}</div>
          </div>
          <div className="text-right">
            <div className="text-xs">
              <span className="text-foreground">{weather.high}°</span><span className="text-muted-foreground"> / {weather.low}°</span>
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">Feels {weather.feelsLike}°</div>
          </div>
        </div>
        
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2">
            <Droplets className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-muted-foreground">Humidity</span>
            <span className="tabular-nums">{weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-muted-foreground">Wind</span>
            <span className="tabular-nums">{weather.wind} {weather.windDir}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-muted-foreground">Pressure</span>
            <span className="tabular-nums">{weather.pressure}</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-muted-foreground">Visibility</span>
            <span className="tabular-nums">{weather.visibility} mi</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-muted-foreground">UV Index</span>
            <span className="tabular-nums">{weather.uvIndex}</span>
          </div>
        </div>
      </div>
      <div className="pt-2 mt-2 border-t border-border/30">
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-2">
            <Sunrise className="h-3.5 w-3.5 text-amber-400" />
            <span className="tabular-nums text-foreground">{sunTimes?.sunrise || "—"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Sunset className="h-3.5 w-3.5 text-orange-500" />
            <span className="tabular-nums text-foreground">{sunTimes?.sunset || "—"}</span>
          </div>
        </div>
        <div className="relative w-full h-[5rem] rounded overflow-hidden">
          <img
            src={`https://www.timeanddate.com/scripts/sunmap.php?iso=${new Date().toISOString().slice(0,16)}`}
            alt="Day/Night World Map"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: "brightness(0.85) saturate(1.2)", objectPosition: "center 40%" }}
          />
          <div 
            className="absolute w-2 h-2 rounded-full z-10"
            style={{ 
              left: "27.5%", 
              top: "30%",
              background: "#3b82f6",
              boxShadow: "0 0 8px 3px rgba(59, 130, 246, 0.7), 0 0 16px 6px rgba(59, 130, 246, 0.4)",
              transform: "translate(-50%, -50%)"
            }}
            title="Mooresville, NC"
          />
        </div>
      </div>
    </div>
  );
}

function RadarCard() {
  return (
    <div className="mat p-4 flex flex-col h-full" data-testid="card-radar">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Weather Radar</span>
        <span className="ml-auto text-[10px] text-muted-foreground">Mooresville, NC</span>
      </div>
      <div className="flex-1 relative rounded-lg overflow-hidden min-h-[200px]">
        <iframe
          src="https://embed.windy.com/embed2.html?lat=35.58&lon=-80.82&zoom=8&level=surface&overlay=radar&menu=&message=&marker=&calendar=&pressure=&type=map&location=coordinates&detail=&detailLat=35.58&detailLon=-80.82&metricWind=default&metricTemp=default&radarRange=-1"
          className="absolute inset-0 w-full h-full border-0"
          style={{ filter: "brightness(0.7) saturate(0.8)" }}
        />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "rgba(59, 130, 246, 0.15)", mixBlendMode: "overlay" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at center, transparent 60%, rgba(5, 13, 26, 0.5) 100%)" }} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[90%] h-[90%] rounded-full" style={{ border: "1px solid rgba(59, 130, 246, 0.15)" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[60%] h-[60%] rounded-full" style={{ border: "1px solid rgba(59, 130, 246, 0.15)" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[30%] h-[30%] rounded-full" style={{ border: "1px solid rgba(59, 130, 246, 0.15)" }} />
        </div>
        <div className="absolute inset-0 animate-radar-sweep pointer-events-none" style={{ transformOrigin: "center center" }}>
          <div className="absolute top-1/2 left-1/2 -translate-y-1/2 h-[2px] origin-left" style={{ width: "45%", background: "linear-gradient(to right, #3b82f6, transparent)" }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full z-10 pointer-events-none" style={{ background: "#3b82f6", boxShadow: "0 0 12px 4px rgba(59, 130, 246, 0.6), 0 0 24px 8px rgba(59, 130, 246, 0.3)" }} />
      </div>
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-3 text-[9px]">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-muted-foreground">Light</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-muted-foreground">Heavy</span>
          </div>
        </div>
        <span className="text-[9px] text-muted-foreground/60">Live radar data</span>
      </div>
    </div>
  );
}

function AlarmsCard() {
  const { data: alarms = [] } = useQuery({ queryKey: ["/api/alarms"] });
  const sortedAlarms = [...(alarms as any[])].sort((a, b) => a.time.localeCompare(b.time));
  const allOff = sortedAlarms.every((a: any) => !a.isEnabled);
  const toggleAlarm = useMutation({
    mutationFn: async ({ id, isEnabled }: { id: number; isEnabled: boolean }) => {
      await apiRequest("PUT", `/api/alarms/${id}`, { isEnabled });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/alarms"] }),
  });
  const toggleAll = useMutation({
    mutationFn: async () => {
      const newState = allOff;
      for (const alarm of sortedAlarms) {
        await apiRequest("PUT", `/api/alarms/${alarm.id}`, { isEnabled: newState });
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/alarms"] }),
  });
  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="mat p-4 h-full flex flex-col overflow-hidden" data-testid="card-alarms">
      <CardHeader icon={Bell} title="Alarms" />
      <div className="flex-1 flex flex-col min-h-0">
        <div className="text-xs text-muted-foreground/60 mb-3">Next Alarm</div>
        <div className="space-y-1.5 overflow-hidden flex-1">
          {sortedAlarms.slice(0, 3).map((alarm: any, idx: number) => (
            <div key={alarm.id} className={`rounded-md px-3 py-2 ${!alarm.isEnabled ? 'bg-primary/20 glow-blue-sm' : 'bg-muted/40'}`} data-testid={`alarm-${alarm.id}`}>
              <div className={`text-xl font-bold tabular-nums leading-none ${!alarm.isEnabled ? 'text-primary text-glow-blue-sm' : 'text-muted-foreground/50'}`}>{alarm.time}</div>
              <div className={`text-xs mt-0.5 truncate ${!alarm.isEnabled ? 'text-foreground' : 'text-muted-foreground/50'}`}>{alarm.label}</div>
              <div className="flex gap-2 mt-1.5 text-[11px]">
                {["S","M","T","W","T","F","S"].map((day, d) => (
                  <span key={d} className={alarm.daysOfWeek?.includes(d) && !alarm.isEnabled ? "text-primary font-semibold" : "text-muted-foreground/40"}>{day}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 mx-1 flex gap-2">
          {sortedAlarms.slice(0, 3).map((alarm: any, idx: number) => (
            <button
              key={alarm.id}
              onClick={() => toggleAlarm.mutate({ id: alarm.id, isEnabled: !alarm.isEnabled })}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors ${
                alarm.isEnabled 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                  : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
              }`}
              data-testid={`button-toggle-alarm-${idx + 1}`}
            >
              A{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketsCard() {
  const { data: liveStocks = [], isLoading } = useQuery({ 
    queryKey: ["/api/stocks/live"],
    refetchInterval: 15 * 60 * 1000,
  });

  const allStocks = liveStocks as any[];
  const indices = allStocks.filter((s: any) => s.isIndex);
  const stocks = allStocks.filter((s: any) => !s.isIndex);

  return (
    <div className="mat p-3" data-testid="card-markets">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Markets</span>
        <span className="ml-auto text-[10px] text-muted-foreground tabular-nums flex items-center gap-1">
          {isLoading ? "Loading..." : format(new Date(), "h:mm a")}
          <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
        </span>
      </div>
      <div className="grid grid-cols-6 gap-2 mb-3">
        {indices.map((idx: any) => {
          const up = idx.changePct >= 0;
          return (
            <div key={idx.symbol} className="border border-border/30 rounded-md p-2 text-center" data-testid={`index-${idx.symbol}`}>
              <div className="text-[10px] text-muted-foreground">{idx.symbol}</div>
              <div className="text-sm font-semibold tabular-nums">{idx.price?.toFixed(2) || "—"}</div>
              <div className={`text-[10px] tabular-nums ${up ? "text-emerald-500" : "text-red-400"}`}>
                {up ? "+" : ""}{idx.changePct?.toFixed(2) || 0}%
              </div>
            </div>
          );
        })}
      </div>
      <div className="space-y-1.5">
        {stocks.map((s: any) => {
          const up = s.changePct >= 0;
          const shares = s.shares || 0;
          const portfolioValue = shares > 0 ? shares * (s.price || 0) : 0;
          return (
            <div key={s.symbol} className="flex items-center text-xs gap-2" data-testid={`stock-${s.symbol}`}>
              <div className="font-medium shrink-0 w-12 text-right">{s.symbol}</div>
              <div className="text-muted-foreground/60 shrink-0 w-32 truncate">{s.name}</div>
              <div className="flex-1 border-b border-dotted border-muted-foreground/20 mb-1" />
              {shares > 0 && (
                <div className="text-primary font-semibold tabular-nums shrink-0" data-testid={`portfolio-${s.symbol}`}>
                  ${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              )}
              <div className="font-medium tabular-nums shrink-0">${s.price?.toFixed(2) || "—"}</div>
              <div className={`text-[10px] tabular-nums shrink-0 w-16 text-right ${up ? "text-emerald-500" : "text-red-400"}`}>
                {up ? "+" : ""}{s.changePct?.toFixed(2) || 0}%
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
    { day: "Today", date: "Dec 30", high: 54, low: 32, icon: "cloud", cond: "Partly Cloudy", precip: 0, wind: 6, time: "7:27" }, 
    { day: "Tue", date: "Dec 31", high: 58, low: 38, icon: "sun", cond: "Mostly Sunny", precip: 0, wind: 5, time: "7:27" },
    { day: "Wed", date: "Jan 1", high: 52, low: 35, icon: "cloud", cond: "Cloudy", precip: 20, wind: 8, time: "7:27" }, 
    { day: "Thu", date: "Jan 2", high: 48, low: 30, icon: "rain", cond: "Rain Likely", precip: 65, wind: 12, time: "7:28" },
    { day: "Fri", date: "Jan 3", high: 45, low: 28, icon: "cloud", cond: "Mostly Cloudy", precip: 10, wind: 10, time: "7:28" }, 
    { day: "Sat", date: "Jan 4", high: 50, low: 32, icon: "sun", cond: "Sunny", precip: 0, wind: 5, time: "7:28" },
    { day: "Sun", date: "Jan 5", high: 55, low: 36, icon: "sun", cond: "Clear Skies", precip: 0, wind: 4, time: "7:28" }, 
    { day: "Mon", date: "Jan 6", high: 58, low: 40, icon: "cloud", cond: "Partly Cloudy", precip: 5, wind: 6, time: "7:28" },
    { day: "Tue", date: "Jan 7", high: 52, low: 34, icon: "rain", cond: "Showers", precip: 45, wind: 14, time: "7:29" }, 
    { day: "Wed", date: "Jan 8", high: 46, low: 28, icon: "cloud", cond: "Cloudy", precip: 15, wind: 8, time: "7:29" },
  ];
  
  const getIcon = (i: string) => {
    const cls = "h-5 w-5";
    if (i === "sun") return <Sun className={`${cls} text-amber-400`} />;
    if (i === "rain") return <CloudRain className={`${cls} text-blue-400`} />;
    if (i === "snow") return <CloudSnow className={`${cls} text-blue-200`} />;
    return <Cloud className={`${cls} text-orange-400`} />;
  };

  return (
    <div className="mat p-3" data-testid="card-forecast">
      <div className="flex items-center gap-2 mb-3">
        <Thermometer className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">10-Day Forecast</span>
        <span className="ml-auto text-[10px] text-muted-foreground">Mooresville, NC</span>
      </div>
      <div className="space-y-1">
        {forecast.map((d, i) => (
          <div key={i} className={`grid grid-cols-[3rem_1.5rem_4rem_3.5rem_2.5rem_3.5rem_2rem] items-center text-xs gap-2 py-1 ${i === 0 ? 'border-t border-b border-border/20' : ''}`} data-testid={`forecast-${i}`}>
            <div>
              <div className={`font-medium ${i === 0 ? 'text-foreground' : 'text-muted-foreground'}`}>{d.day}</div>
              <div className="text-[10px] text-muted-foreground/60">{d.date}</div>
            </div>
            <span>{getIcon(d.icon)}</span>
            <span className="text-muted-foreground text-[11px] truncate">{d.cond}</span>
            <div className="flex items-center gap-0.5 tabular-nums">
              <span className="font-medium">{d.high}°</span>
              <span className="text-muted-foreground/50">/</span>
              <span className="text-muted-foreground/60">{d.low}°</span>
            </div>
            <div className="flex items-center gap-0.5 text-muted-foreground/60">
              <Droplets className="h-3 w-3" />
              <span className="tabular-nums">{d.precip}%</span>
            </div>
            <div className="flex items-center gap-0.5 text-muted-foreground/60">
              <Wind className="h-3 w-3" />
              <span className="tabular-nums">{d.wind}mph</span>
            </div>
            <span className="text-muted-foreground/50 tabular-nums text-[10px] text-right">{d.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsCard() {
  const { data: liveNews, isLoading } = useQuery({ 
    queryKey: ["/api/news/live"], 
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  const getTimeAgo = (publishedAt: string) => {
    const now = new Date();
    const published = new Date(publishedAt);
    const diffMs = now.getTime() - published.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  const categoryColors: Record<string, string> = {
    ECONOMY: "bg-emerald-500/20 text-emerald-400",
    TECH: "bg-blue-500/20 text-blue-400",
    ENERGY: "bg-amber-500/20 text-amber-400",
    POLITICS: "bg-purple-500/20 text-purple-400",
    HEALTH: "bg-pink-500/20 text-pink-400",
    MARKETS: "bg-cyan-500/20 text-cyan-400",
    CRYPTO: "bg-orange-500/20 text-orange-400",
    NEWS: "bg-gray-500/20 text-gray-400",
    WORLD: "bg-indigo-500/20 text-indigo-400",
    SPORTS: "bg-red-500/20 text-red-400",
  };

  const headlines = (liveNews as any[]) || [];

  return (
    <div className="mat p-3" data-testid="card-news">
      <div className="flex items-center gap-2 mb-2">
        <Newspaper className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Headlines</span>
        <span className="ml-auto text-[10px] text-muted-foreground/60">
          {isLoading ? "Loading..." : "Live"}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {headlines.slice(0, 30).map((n: any, i: number) => (
          <a 
            key={i} 
            href={n.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="space-y-1 hover:opacity-80 transition-opacity" 
            data-testid={`news-${i}`}
          >
            <div className="flex items-center gap-2">
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${categoryColors[n.category] || 'bg-muted text-muted-foreground'}`}>
                {n.category}
              </span>
              <span className="text-[10px] text-muted-foreground/50">
                {n.publishedAt ? getTimeAgo(n.publishedAt) : n.source}
              </span>
            </div>
            <div className="text-xs leading-tight line-clamp-2">{n.title}</div>
          </a>
        ))}
      </div>
    </div>
  );
}

function SettingsModal({ open, onClose, brightness, setBrightness }: { open: boolean; onClose: () => void; brightness: number; setBrightness: (v: number) => void }) {
  const { toast } = useToast();
  const { data: alarms = [] } = useQuery({ queryKey: ["/api/alarms"] });
  const { data: stocks = [] } = useQuery({ queryKey: ["/api/stocks"] });
  const [location, setLocation] = useState({ city: "Mooresville", state: "NC", zip: "28117" });
  const [newAlarm, setNewAlarm] = useState({ time: "07:00", label: "", daysOfWeek: [1, 2, 3, 4, 5] });
  const [newStock, setNewStock] = useState({ symbol: "", name: "", shares: 0 });
  const [saving, setSaving] = useState(false);
  const [savingAlarms, setSavingAlarms] = useState(false);
  const [savingStocks, setSavingStocks] = useState(false);
  const [editedAlarms, setEditedAlarms] = useState<Record<number, { daysOfWeek?: number[]; time?: string }>>({});
  const [editedStocks, setEditedStocks] = useState<Record<number, { shares?: number }>>({});

  const createAlarm = useMutation({
    mutationFn: async (alarm: { time: string; label: string; daysOfWeek: number[] }) => {
      await apiRequest("POST", "/api/alarms", { ...alarm, isEnabled: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alarms"] });
      setNewAlarm({ time: "07:00", label: "", daysOfWeek: [1, 2, 3, 4, 5] });
    },
  });

  const deleteAlarm = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/alarms/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/alarms"] }),
  });

  const updateAlarm = useMutation({
    mutationFn: async ({ id, ...changes }: { id: number; daysOfWeek?: number[]; time?: string }) => {
      await apiRequest("PATCH", `/api/alarms/${id}`, changes);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/alarms"] }),
  });

  const toggleDay = (alarmId: number, currentDays: number[], dayIndex: number) => {
    const newDays = currentDays.includes(dayIndex)
      ? currentDays.filter(d => d !== dayIndex)
      : [...currentDays, dayIndex];
    setEditedAlarms({ ...editedAlarms, [alarmId]: { ...editedAlarms[alarmId], daysOfWeek: newDays } });
  };

  const updateAlarmTime = (alarmId: number, time: string) => {
    setEditedAlarms({ ...editedAlarms, [alarmId]: { ...editedAlarms[alarmId], time } });
  };

  const getAlarmDays = (alarm: any) => {
    return editedAlarms[alarm.id]?.daysOfWeek ?? alarm.daysOfWeek ?? [];
  };

  const getAlarmTime = (alarm: any) => {
    return editedAlarms[alarm.id]?.time ?? alarm.time;
  };

  const saveAllAlarms = async () => {
    setSavingAlarms(true);
    for (const [id, changes] of Object.entries(editedAlarms)) {
      await updateAlarm.mutateAsync({ id: Number(id), ...changes });
    }
    setEditedAlarms({});
    setSavingAlarms(false);
  };

  const createStock = useMutation({
    mutationFn: async (stock: { symbol: string; name: string; shares: number }) => {
      const res = await apiRequest("POST", "/api/stocks", stock);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stocks/live"] });
      setNewStock({ symbol: "", name: "", shares: 0 });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteStock = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/stocks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stocks/live"] });
    },
  });

  const updateStock = useMutation({
    mutationFn: async ({ id, ...changes }: { id: number; shares?: number }) => {
      const res = await apiRequest("PATCH", `/api/stocks/${id}`, changes);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stocks/live"] });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const updateStockShares = (stockId: number, shares: number) => {
    setEditedStocks({ ...editedStocks, [stockId]: { shares } });
  };

  const getStockShares = (stock: any) => {
    return editedStocks[stock.id]?.shares ?? stock.shares ?? 0;
  };

  const saveAllStocks = async () => {
    setSavingStocks(true);
    try {
      for (const [id, changes] of Object.entries(editedStocks)) {
        await updateStock.mutateAsync({ id: Number(id), ...changes });
      }
      setEditedStocks({});
      setTimeout(() => setSavingStocks(false), 800);
    } catch (error) {
      setSavingStocks(false);
    }
  };

  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-w-2xl bg-card border-border glow-blue">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary">
            <Settings className="w-5 h-5" />
            Settings
          </DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="location" className="mt-4">
          <TabsList className="w-full flex bg-transparent border-b border-border rounded-none p-0 h-auto">
            <TabsTrigger value="location" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-location">Location</TabsTrigger>
            <TabsTrigger value="display" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-display">Display</TabsTrigger>
            <TabsTrigger value="alarms" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-alarms">Alarms</TabsTrigger>
            <TabsTrigger value="news" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-news">News</TabsTrigger>
            <TabsTrigger value="stocks" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-stocks">Stocks</TabsTrigger>
          </TabsList>

          <TabsContent value="location" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="zip">Zip Code</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="zip"
                    value={location.zip}
                    onChange={(e) => setLocation({ ...location, zip: e.target.value })}
                    className="bg-muted/50 w-32"
                    placeholder="28117"
                    data-testid="input-zip"
                  />
                  <Button
                    variant="outline"
                    onClick={async () => {
                      if (location.zip.length === 5) {
                        try {
                          const res = await fetch(`https://api.zippopotam.us/us/${location.zip}`);
                          if (res.ok) {
                            const data = await res.json();
                            setLocation({
                              ...location,
                              city: data.places[0]["place name"],
                              state: data.places[0]["state abbreviation"]
                            });
                          }
                        } catch (e) {
                          console.error("Zip lookup failed", e);
                        }
                      }
                    }}
                    disabled={location.zip.length !== 5}
                    data-testid="button-lookup-zip"
                  >
                    Lookup
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={location.city}
                    readOnly
                    className="bg-muted/30"
                    data-testid="input-city"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={location.state}
                    readOnly
                    className="bg-muted/30"
                    data-testid="input-state"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Location is used for weather and radar data.</p>
              <div className="flex justify-end">
                <Button 
                  className={saving ? "bg-green-600 text-white" : "glow-blue-sm"}
                  onClick={async () => {
                    setSaving(true);
                    await new Promise(r => setTimeout(r, 800));
                    setSaving(false);
                  }}
                  disabled={saving}
                  data-testid="button-save-location"
                >
                  {saving ? "Saved!" : "Save Location"}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="display" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Screen Brightness</Label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="flex-1 accent-primary"
                    data-testid="slider-brightness"
                  />
                  <span className="text-sm tabular-nums w-12">{brightness}%</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">NightDash is designed for dark environments and always runs in dark mode.</p>
            </div>
          </TabsContent>

          <TabsContent value="alarms" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {(alarms as any[]).map((alarm: any) => (
                  <div key={alarm.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-md">
                    <div className="flex-1">
                      <Input
                        type="time"
                        value={getAlarmTime(alarm)}
                        onChange={(e) => updateAlarmTime(alarm.id, e.target.value)}
                        className="bg-muted/50 w-28 font-bold tabular-nums text-primary"
                        data-testid={`input-alarm-time-${alarm.id}`}
                      />
                      <div className="text-xs text-muted-foreground mt-1">{alarm.label || "No label"}</div>
                    </div>
                    <div className="flex gap-2">
                      {dayNames.map((d, i) => (
                        <button
                          key={i}
                          onClick={() => toggleDay(alarm.id, getAlarmDays(alarm), i)}
                          className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium ${getAlarmDays(alarm).includes(i) ? 'bg-primary text-primary-foreground' : 'bg-muted/50 text-muted-foreground/40'}`}
                          data-testid={`button-alarm-${alarm.id}-day-${i}`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-red-400 hover:text-red-300"
                      onClick={() => deleteAlarm.mutate(alarm.id)}
                      disabled={deleteAlarm.isPending}
                      data-testid={`button-delete-alarm-${alarm.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4">
                <Label className="text-sm font-medium">Add New Alarm</Label>
                <div className="flex items-end gap-3 mt-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Time</Label>
                    <Input
                      type="time"
                      value={newAlarm.time}
                      onChange={(e) => setNewAlarm({ ...newAlarm, time: e.target.value })}
                      className="bg-muted/50 w-28"
                      data-testid="input-new-alarm-time"
                    />
                  </div>
                  <div className="space-y-1 flex-1">
                    <Label className="text-xs">Label</Label>
                    <Input
                      value={newAlarm.label}
                      onChange={(e) => setNewAlarm({ ...newAlarm, label: e.target.value })}
                      placeholder="Alarm label"
                      className="bg-muted/50"
                      data-testid="input-new-alarm-label"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Days</Label>
                    <div className="flex gap-2">
                      {dayNames.map((d, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            const days = newAlarm.daysOfWeek.includes(i)
                              ? newAlarm.daysOfWeek.filter(x => x !== i)
                              : [...newAlarm.daysOfWeek, i];
                            setNewAlarm({ ...newAlarm, daysOfWeek: days });
                          }}
                          className={`w-8 h-8 text-sm font-medium rounded ${newAlarm.daysOfWeek.includes(i) ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                          data-testid={`button-day-${i}`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Button
                    onClick={() => createAlarm.mutate(newAlarm)}
                    disabled={!newAlarm.time || createAlarm.isPending}
                    className="glow-blue-sm"
                    data-testid="button-add-alarm"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {createAlarm.isPending ? "Adding..." : "Add"}
                  </Button>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button 
                  className={savingAlarms ? "bg-green-600 text-white" : "glow-blue-sm"}
                  onClick={saveAllAlarms}
                  disabled={savingAlarms || Object.keys(editedAlarms).length === 0}
                  data-testid="button-save-alarms"
                >
                  {savingAlarms ? "Saved!" : "Save Alarms"}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="news" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>News Categories</Label>
                <p className="text-xs text-muted-foreground">Select which news categories to display</p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {["Headlines", "Politics", "Business", "Tech", "Sports", "Entertainment"].map((cat) => (
                    <div key={cat} className="flex items-center gap-2">
                      <input type="checkbox" id={`news-${cat}`} defaultChecked className="accent-primary" />
                      <Label htmlFor={`news-${cat}`} className="text-sm">{cat}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Refresh Interval</Label>
                <select className="w-full bg-muted/50 border border-border rounded-md p-2 text-sm" data-testid="select-news-refresh">
                  <option value="5">Every 5 minutes</option>
                  <option value="10">Every 10 minutes</option>
                  <option value="15">Every 15 minutes</option>
                  <option value="30">Every 30 minutes</option>
                </select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="stocks" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {(stocks as any[]).map((stock: any) => (
                  <div key={stock.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-md">
                    <div className="flex-1">
                      <div className="font-bold text-primary">{stock.symbol}</div>
                      <div className="text-xs text-muted-foreground">{stock.name || "Unknown"}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label className="text-xs">Shares</Label>
                      <Input
                        type="number"
                        min="0"
                        value={getStockShares(stock)}
                        onChange={(e) => updateStockShares(stock.id, Number(e.target.value))}
                        className="bg-muted/50 w-24 tabular-nums"
                        data-testid={`input-stock-shares-${stock.id}`}
                      />
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-red-400 hover:text-red-300"
                      onClick={() => deleteStock.mutate(stock.id)}
                      disabled={deleteStock.isPending}
                      data-testid={`button-delete-stock-${stock.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4">
                <Label className="text-sm font-medium">Add New Stock</Label>
                <div className="flex items-end gap-3 mt-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Symbol</Label>
                    <Input
                      value={newStock.symbol}
                      onChange={(e) => setNewStock({ ...newStock, symbol: e.target.value.toUpperCase() })}
                      placeholder="AAPL"
                      className="bg-muted/50 w-20"
                      data-testid="input-new-stock-symbol"
                    />
                  </div>
                  <div className="space-y-1 flex-1">
                    <Label className="text-xs">Name</Label>
                    <Input
                      value={newStock.name}
                      onChange={(e) => setNewStock({ ...newStock, name: e.target.value })}
                      placeholder="Apple Inc."
                      className="bg-muted/50"
                      data-testid="input-new-stock-name"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Shares</Label>
                    <Input
                      type="number"
                      min="0"
                      value={newStock.shares}
                      onChange={(e) => setNewStock({ ...newStock, shares: Number(e.target.value) })}
                      className="bg-muted/50 w-20 tabular-nums"
                      data-testid="input-new-stock-shares"
                    />
                  </div>
                  <Button
                    type="button"
                    onClick={() => createStock.mutate(newStock)}
                    disabled={!newStock.symbol || createStock.isPending}
                    className="glow-blue-sm"
                    data-testid="button-add-stock"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {createStock.isPending ? "Adding..." : "Add"}
                  </Button>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button 
                  className={savingStocks ? "bg-green-600 text-white" : "glow-blue-sm"}
                  onClick={saveAllStocks}
                  disabled={savingStocks || Object.keys(editedStocks).length === 0}
                  data-testid="button-save-stocks"
                >
                  {savingStocks ? "Saved!" : "Save Stocks"}
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function Header({ onSettingsClick, brightness, setBrightness, theme, setTheme }: { onSettingsClick: () => void; brightness: number; setBrightness: (v: number) => void; theme: string; setTheme: (v: string) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(100);

  const handleMediaControl = (action: 'play' | 'pause' | 'stop') => {
    const mediaElements = document.querySelectorAll('audio, video');
    mediaElements.forEach((media: any) => {
      if (action === 'play') {
        media.play();
        setIsPlaying(true);
      } else if (action === 'pause' || action === 'stop') {
        media.pause();
        if (action === 'stop') media.currentTime = 0;
        setIsPlaying(false);
      }
    });
    
    if ('mediaSession' in navigator) {
      if (action === 'play') {
        navigator.mediaSession.playbackState = 'playing';
      } else {
        navigator.mediaSession.playbackState = 'paused';
      }
    }
  };

  const handleVolumeChange = (delta: number) => {
    const newVolume = Math.max(0, Math.min(100, volume + delta));
    setVolume(newVolume);
    const mediaElements = document.querySelectorAll('audio, video');
    mediaElements.forEach((media: any) => {
      media.volume = newVolume / 100;
    });
  };

  return (
    <div className="flex items-center justify-between mb-3 pb-3 border-b border-border/20">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/20">
          <span className="text-primary font-bold text-lg">N</span>
        </div>
        <div className="flex items-baseline gap-2">
          <h1 className="text-lg font-medium tracking-tight">
            <span className="text-foreground">Night</span>
            <span className="text-primary">Dash</span>
          </h1>
          <span className="text-[10px] text-muted-foreground/50">v0.78</span>
        </div>
      </div>
      <div className="flex items-center gap-1 bg-primary/20 rounded-md p-1 glow-blue-sm">
        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleVolumeChange(-10)} data-testid="button-volume-down">
          <VolumeX className="w-4 h-4 text-primary" />
        </Button>
        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleVolumeChange(10)} data-testid="button-volume-up">
          <Volume2 className="w-4 h-4 text-primary" />
        </Button>
        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleMediaControl(isPlaying ? 'pause' : 'play')} data-testid="button-start">
          {isPlaying ? <Pause className="w-4 h-4 text-primary" /> : <Play className="w-4 h-4 text-primary" />}
        </Button>
        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleMediaControl('stop')} data-testid="button-stop">
          <Square className="w-4 h-4 text-primary" />
        </Button>
        <span className="text-[10px] text-primary/70 tabular-nums w-8 text-center">{volume}%</span>
        <div className="w-px h-5 bg-primary/30 mx-1" />
        <Sun className="w-3.5 h-3.5 text-primary/50 ml-1" />
        <input
          type="range"
          min="20"
          max="100"
          value={brightness}
          onChange={(e) => setBrightness(Number(e.target.value))}
          className="w-48 h-2 accent-primary cursor-pointer"
          data-testid="slider-brightness-header"
        />
        <span className="text-xs text-muted-foreground ml-2 tabular-nums w-10">{brightness}%</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-muted-foreground hover:text-foreground" onClick={onSettingsClick} data-testid="button-settings">
          <Settings className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 bg-muted/30 rounded-full p-1">
          <button 
            className={`w-6 h-6 rounded-full flex items-center justify-center ${theme === 'light' ? 'bg-primary glow-blue-sm' : 'bg-muted'}`}
            onClick={() => setTheme('light')}
            data-testid="button-theme-light"
          >
            <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
          </button>
          <button 
            className={`w-6 h-6 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-primary glow-blue-sm' : 'bg-muted'}`}
            onClick={() => setTheme('dark')}
            data-testid="button-theme-dark"
          >
            <svg className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-primary-foreground' : 'text-muted-foreground'}`} fill="currentColor" viewBox="0 0 24 24">
              <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function useAlarmSystem() {
  const { data: alarms = [] } = useQuery({ queryKey: ["/api/alarms"] });
  const [activeAlarm, setActiveAlarm] = useState<any>(null);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);

  const playAlarmSound = () => {
    const ctx = new AudioContext();
    setAudioContext(ctx);
    
    const playChime = (startTime: number, freq: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
      osc.start(startTime);
      osc.stop(startTime + 0.5);
    };

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => playChime(now + i * 0.15, freq));
    
    const repeatAlarm = setInterval(() => {
      if (ctx.state === "closed") {
        clearInterval(repeatAlarm);
        return;
      }
      const t = ctx.currentTime;
      notes.forEach((freq, i) => playChime(t + i * 0.15, freq));
    }, 2000);

    return () => clearInterval(repeatAlarm);
  };

  const stopAlarm = () => {
    if (audioContext) {
      audioContext.close();
      setAudioContext(null);
    }
    setActiveAlarm(null);
  };

  useEffect(() => {
    const checkAlarms = () => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const currentDay = now.getDay();

      (alarms as any[]).forEach((alarm: any) => {
        if (
          alarm.isEnabled &&
          alarm.time === currentTime &&
          alarm.daysOfWeek?.includes(currentDay) &&
          now.getSeconds() === 0
        ) {
          setActiveAlarm(alarm);
          playAlarmSound();
        }
      });
    };

    const interval = setInterval(checkAlarms, 1000);
    return () => clearInterval(interval);
  }, [alarms]);

  return { activeAlarm, stopAlarm };
}

function AlarmModal({ alarm, onDismiss }: { alarm: any; onDismiss: () => void }) {
  if (!alarm) return null;
  
  return (
    <Dialog open={!!alarm} onOpenChange={() => onDismiss()}>
      <DialogContent className="max-w-sm bg-card border-primary glow-blue">
        <div className="text-center py-6">
          <Bell className="w-16 h-16 mx-auto text-primary animate-bounce mb-4" />
          <div className="text-4xl font-bold text-primary tabular-nums mb-2">{alarm.time}</div>
          <div className="text-lg text-muted-foreground mb-6">{alarm.label || "Alarm"}</div>
          <Button onClick={onDismiss} className="glow-blue-sm px-8" data-testid="button-dismiss-alarm">
            Dismiss
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Dashboard() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });
  const { activeAlarm, stopAlarm } = useAlarmSystem();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  return (
    <div className="min-h-screen bg-background p-4" style={{ filter: `brightness(${brightness / 100})` }}>
      <Header onSettingsClick={() => setSettingsOpen(true)} brightness={brightness} setBrightness={setBrightness} theme={theme} setTheme={setTheme} />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} brightness={brightness} setBrightness={setBrightness} />
      <AlarmModal alarm={activeAlarm} onDismiss={stopAlarm} />
      <div className="flex flex-col gap-3">
        {/* Row 1: Time/Calendar | Alarms | Weather | Radar */}
        <div className="grid grid-cols-6 gap-3" style={{ height: "24rem" }}>
          <div className="col-span-2 h-full overflow-hidden">
            <TimeCard />
          </div>
          <div className="col-span-1 h-full overflow-hidden">
            <WeatherCard />
          </div>
          <div className="col-span-1 h-full overflow-hidden">
            <AlarmsCard />
          </div>
          <div className="col-span-2 h-full overflow-hidden">
            <RadarCard />
          </div>
        </div>
        
        {/* Row 2: Headlines | 10-Day Forecast | Markets */}
        <div className="grid grid-cols-6 gap-3 mt-1">
          <div className="col-span-2">
            <NewsCard />
          </div>
          <div className="col-span-2">
            <ForecastCard />
          </div>
          <div className="col-span-2">
            <MarketsCard />
          </div>
        </div>
      </div>
    </div>
  );
}
