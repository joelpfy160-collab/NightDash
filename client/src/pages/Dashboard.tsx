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
    <div className="mat p-4 h-full flex flex-col" data-testid="card-clock">
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-baseline gap-2" data-testid="text-time">
          <span className="text-8xl font-semibold tracking-tight tabular-nums text-primary">{format(time, "h")}</span>
          <span className="text-8xl font-semibold tracking-tight text-orange-500 animate-pulse">{":"}</span>
          <span className="text-8xl font-semibold tracking-tight tabular-nums text-primary">{format(time, "mm")}</span>
          <span className="text-2xl font-medium text-muted-foreground tabular-nums">{format(time, "ss")}</span>
          <span className="text-xl font-medium text-muted-foreground/60">{format(time, "a")}</span>
        </div>
        <div className="text-sm text-muted-foreground mt-1" data-testid="text-date">
          {format(time, "EEEE, MMMM d, yyyy")}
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
              className={`py-0.5 rounded-sm tabular-nums ${isToday(day) ? "bg-primary text-primary-foreground" : "text-foreground/70"}`}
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
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Droplets className="h-3.5 w-3.5 text-muted-foreground/50" />
            <span className="text-muted-foreground flex-1">Humidity</span>
            <span className="tabular-nums text-right min-w-[3rem]">{weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-3.5 w-3.5 text-muted-foreground/50" />
            <span className="text-muted-foreground flex-1">Wind</span>
            <span className="tabular-nums text-right min-w-[3rem]">{weather.wind} {weather.windDir}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-3.5 w-3.5 text-muted-foreground/50" />
            <span className="text-muted-foreground flex-1">Pressure</span>
            <span className="tabular-nums text-right min-w-[3rem]">{weather.pressure}"</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-3.5 w-3.5 text-muted-foreground/50" />
            <span className="text-muted-foreground flex-1">Visibility</span>
            <span className="tabular-nums text-right min-w-[3rem]">{weather.visibility} mi</span>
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
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full aspect-square max-w-[150px] overflow-hidden rounded-md bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: "linear-gradient(0deg, transparent 24%, rgba(59, 130, 246, 0.1) 25%, rgba(59, 130, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.1) 75%, rgba(59, 130, 246, 0.1) 76%, transparent 77%), linear-gradient(90deg, transparent 24%, rgba(59, 130, 246, 0.1) 25%, rgba(59, 130, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.1) 75%, rgba(59, 130, 246, 0.1) 76%, transparent 77%)",
            backgroundSize: "20px 20px"
          }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary ring-2 ring-primary/30" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center animate-radar-sweep">
            <div className="absolute w-1/2 h-[2px] origin-left bg-gradient-to-r from-primary via-primary/50 to-transparent" />
          </div>
          <div className="absolute top-[15%] left-[10%] w-[35%] h-[25%] rounded-full bg-emerald-500/30 blur-sm animate-cloud-drift" />
          <div className="absolute top-[35%] left-[5%] w-[25%] h-[18%] rounded-full bg-emerald-400/25 blur-sm animate-cloud-drift" style={{ animationDelay: "-2s" }} />
          <div className="absolute top-[55%] left-[15%] w-[20%] h-[15%] rounded-full bg-yellow-500/30 blur-sm animate-cloud-drift" style={{ animationDelay: "-4s" }} />
          <div className="absolute bottom-[20%] left-[8%] w-[30%] h-[20%] rounded-full bg-emerald-500/20 blur-sm animate-cloud-drift" style={{ animationDelay: "-6s" }} />
          <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] text-muted-foreground/70">
            <Wind className="h-3 w-3" />
            <span>W</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 mt-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
            <span>Light</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
            <span>Mod</span>
          </div>
        </div>
        <span>25 mi</span>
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
    <div className="mat p-4 h-full" data-testid="card-alarms">
      <CardHeader icon={Bell} title="Alarms" />
      <div className="space-y-3">
        {(alarms as any[]).slice(0, 3).map((alarm: any) => (
          <div key={alarm.id} className="flex justify-between items-center" data-testid={`alarm-${alarm.id}`}>
            <div>
              <div className="text-lg font-light tabular-nums">{alarm.time}</div>
              <div className="text-xs text-muted-foreground">{alarm.label}</div>
              <div className="flex gap-0.5 mt-1">
                {[0,1,2,3,4,5,6].map(d => (
                  <span 
                    key={d} 
                    className={`text-[10px] w-3.5 text-center ${alarm.daysOfWeek?.includes(d) ? "text-primary" : "text-muted-foreground/30"}`}
                  >
                    {dayLabels[d]}
                  </span>
                ))}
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
    </div>
  );
}

function StocksCard() {
  const { data: stocks = [] } = useQuery({ queryKey: ["/api/stocks"], refetchInterval: 30000 });
  const prices: Record<string, { price: number; change: number }> = {
    AAPL: { price: 193.42, change: 1.23 }, GOOGL: { price: 141.80, change: -0.45 },
    MSFT: { price: 376.17, change: 2.10 }, TSLA: { price: 248.50, change: -3.20 },
  };
  const indices = [
    { sym: "DJI", val: "42,840", chg: +0.32 },
    { sym: "SPX", val: "5,930", chg: +0.18 },
    { sym: "IXIC", val: "19,480", chg: -0.12 },
    { sym: "RUT", val: "2,285", chg: +0.45 },
    { sym: "VIX", val: "13.42", chg: -2.10 },
    { sym: "TNX", val: "4.28", chg: +0.05 },
  ];

  return (
    <div className="mat p-4" data-testid="card-stocks">
      <CardHeader icon={TrendingUp} title="Watchlist" />
      <div className="grid grid-cols-3 gap-x-3 gap-y-1 mb-3 pb-2 border-b border-border/20">
        {indices.map((idx) => (
          <div key={idx.sym} className="text-[10px] flex items-center justify-between">
            <span className="text-muted-foreground">{idx.sym}</span>
            <span className={idx.chg >= 0 ? "text-emerald-500/80" : "text-red-400/80"}>
              {idx.chg >= 0 ? "+" : ""}{idx.chg.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {(stocks as any[]).map((s: any) => {
          const p = prices[s.symbol] || { price: 0, change: 0 };
          const up = p.change >= 0;
          return (
            <div key={s.id} className="flex items-center text-xs" data-testid={`stock-${s.symbol}`}>
              <span className="font-medium tracking-wide">{s.symbol}</span>
              <span className="flex-1 mx-2 border-b border-dotted border-muted-foreground/20" />
              <span className="tabular-nums text-muted-foreground">{p.price.toFixed(2)}</span>
              <span className={`tabular-nums w-14 text-right ${up ? "text-emerald-500/80" : "text-red-400/80"}`}>
                {up ? "+" : ""}{p.change.toFixed(2)}%
              </span>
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
        {(events as any[]).slice(0, 6).map((e: any) => (
          <div key={e.id} className="flex items-center gap-1.5 shrink-0" data-testid={`event-${e.id}`}>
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
    { day: "Mon", high: 78, low: 62, icon: "sun", cond: "Mostly Sunny" }, 
    { day: "Tue", high: 75, low: 60, icon: "cloud", cond: "Partly Cloudy" },
    { day: "Wed", high: 72, low: 58, icon: "rain", cond: "Scattered Showers" }, 
    { day: "Thu", high: 70, low: 55, icon: "cloud", cond: "Mostly Cloudy" },
    { day: "Fri", high: 73, low: 57, icon: "sun", cond: "Sunny & Warm" }, 
    { day: "Sat", high: 76, low: 60, icon: "sun", cond: "Clear Skies" },
    { day: "Sun", high: 79, low: 63, icon: "sun", cond: "Sunny & Breezy" }, 
    { day: "Mon", high: 80, low: 64, icon: "snow", cond: "Light Snow" },
    { day: "Tue", high: 77, low: 61, icon: "cloud", cond: "Clouds & Sun" }, 
    { day: "Wed", high: 74, low: 58, icon: "rain", cond: "AM Showers" },
  ];
  
  const getIcon = (i: string) => {
    const cls = "h-3.5 w-3.5";
    if (i === "sun") return <Sun className={`${cls} text-amber-400`} />;
    if (i === "rain") return <CloudRain className={`${cls} text-blue-400`} />;
    if (i === "snow") return <CloudSnow className={`${cls} text-blue-200`} />;
    return <Cloud className={`${cls} text-muted-foreground/50`} />;
  };

  return (
    <div className="mat p-4" data-testid="card-forecast">
      <CardHeader icon={Thermometer} title="10-Day" />
      <div className="space-y-1.5">
        {forecast.map((d, i) => (
          <div key={i} data-testid={`forecast-${i}`}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground w-8">{d.day}</span>
              <span>{getIcon(d.icon)}</span>
              <span className="tabular-nums">{d.high}°</span>
              <span className="text-muted-foreground/50 tabular-nums">{d.low}°</span>
            </div>
            <div className="text-[10px] text-muted-foreground/50 ml-8">{d.cond}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsCard() {
  const news = [
    { id: 1, source: "Reuters", time: "2:45 PM", title: "Tech stocks rally as AI investments surge", text: "Major technology companies saw significant gains today as investors continue to pour money into artificial intelligence initiatives." },
    { id: 2, source: "Bloomberg", time: "1:30 PM", title: "Federal Reserve signals potential rate cut", text: "Fed officials indicated they may begin easing monetary policy in the coming months as inflation shows signs of cooling." },
    { id: 3, source: "AP", time: "12:15 PM", title: "Renewable energy breakthrough announced", text: "Scientists have developed a new solar cell technology that could dramatically reduce the cost of clean energy production." },
    { id: 4, source: "CNBC", time: "11:00 AM", title: "Global markets show mixed performance", text: "Asian markets closed higher while European indexes struggled amid ongoing geopolitical concerns." },
    { id: 5, source: "WSJ", time: "10:22 AM", title: "Major merger announced in healthcare", text: "Two pharmaceutical giants have agreed to combine in a deal valued at over $50 billion." },
  ];

  return (
    <div className="mat p-4" data-testid="card-news">
      <CardHeader icon={Newspaper} title="Headlines" />
      <div className="grid grid-cols-3 gap-4">
        {news.map((n) => (
          <div key={n.id} data-testid={`news-${n.id}`}>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-primary/70 uppercase tracking-wider">{n.source}</span>
              <span className="text-[10px] text-muted-foreground/40">{n.time}</span>
            </div>
            <div className="text-sm leading-tight mt-1">{n.title}</div>
            <p className="text-xs text-muted-foreground/60 leading-tight mt-1 line-clamp-2">{n.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center gap-3 mb-2 pb-3 border-b border-border/20">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-lg bg-primary/10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="h-5 w-5 rounded-full border-2 border-primary/60" />
            <div className="absolute top-0.5 right-0 h-4 w-4 rounded-full bg-background" />
            <div className="absolute bottom-1 left-1 h-1 w-1 rounded-full bg-primary/60" />
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-xl font-medium tracking-tight">
          <span className="text-foreground">Night</span>
          <span className="text-primary">Dash</span>
        </h1>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-4">
      <Header />
      <div className="flex flex-col gap-4">
        {/* Row 1: Time | Weather | Alarms | Radar */}
        <div className="flex gap-4 h-[20rem]">
          <div className="flex-[2]">
            <TimeCard />
          </div>
          <div className="flex-[1.3]">
            <WeatherCard />
          </div>
          <div className="flex-1">
            <AlarmsCard />
          </div>
          <div className="flex-1">
            <RadarCard />
          </div>
        </div>
        
        {/* Row 2: Stocks | Forecast | News */}
        <div className="flex gap-4">
          <div className="w-64">
            <StocksCard />
          </div>
          <div className="w-52">
            <ForecastCard />
          </div>
          <div className="flex-1">
            <NewsCard />
          </div>
        </div>
        
        {/* Row 3: Schedule */}
        <CalendarCard />
      </div>
    </div>
  );
}
