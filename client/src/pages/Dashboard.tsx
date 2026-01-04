import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Calendar as CalendarIcon, Newspaper, TrendingUp, Cloud, Sun, Sunrise, Sunset, Car, ChevronUp, ChevronDown, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Eye, Gauge, MapPin, RefreshCw, X, Settings, Trash2, Plus, Maximize, RotateCcw, Heart } from "lucide-react";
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
      <div className="flex-1 flex items-center justify-center min-h-0">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1" data-testid="text-time" style={{ fontSize: 'clamp(3rem, 8vw, 10rem)' }}>
            <span className="font-bold tracking-tight tabular-nums text-primary text-glow-blue" style={{ lineHeight: 1 }}>{format(time, "h")}</span>
            <span className="font-bold tracking-tight text-primary text-glow-blue animate-blink" style={{ lineHeight: 1 }}>{":"}</span>
            <span className="font-bold tracking-tight tabular-nums text-primary text-glow-blue" style={{ lineHeight: 1 }}>{format(time, "mm")}</span>
          </div>
          <div className="text-sm text-muted-foreground mt-1" data-testid="text-date">
            {format(time, "EEEE, MMMM d, yyyy")}
          </div>
        </div>
      </div>
      <div className="border-t border-border/30 pt-3 shrink-0">
        <div className="text-xs text-muted-foreground mb-1">{format(currentMonth, "MMMM yyyy")}</div>
        <div className="grid grid-cols-7 gap-0.5 text-center" style={{ fontSize: 'clamp(0.6rem, 1vw, 0.75rem)' }}>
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

function RadarCard({ location }: { location: { city: string; state: string; lat: number; lon: number } }) {
  const lat = location?.lat || 35.58;
  const lon = location?.lon || -80.82;
  const city = location?.city || "Mooresville";
  const state = location?.state || "NC";
  const [radarFrame, setRadarFrame] = useState<string | null>(null);
  const [radarHost, setRadarHost] = useState<string>("");
  
  useEffect(() => {
    fetch("https://api.rainviewer.com/public/weather-maps.json")
      .then(res => res.json())
      .then(data => {
        setRadarHost(data.host);
        const frames = data.radar?.past || [];
        if (frames.length > 0) {
          setRadarFrame(frames[frames.length - 1].path);
        }
      })
      .catch(console.error);
      
    const interval = setInterval(() => {
      fetch("https://api.rainviewer.com/public/weather-maps.json")
        .then(res => res.json())
        .then(data => {
          setRadarHost(data.host);
          const frames = data.radar?.past || [];
          if (frames.length > 0) {
            setRadarFrame(frames[frames.length - 1].path);
          }
        })
        .catch(console.error);
    }, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const zoom = 8;
  const tileX = Math.floor((lon + 180) / 360 * Math.pow(2, zoom));
  const tileY = Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom));
  
  const radarTileUrl = radarFrame && radarHost 
    ? `${radarHost}${radarFrame}/256/${zoom}/${tileX}/${tileY}/2/1_0.png`
    : null;

  const baseTileUrl = `https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/${zoom}/${tileX}/${tileY}.png`;
  
  return (
    <div className="mat p-4 flex flex-col h-full" data-testid="card-radar">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Weather Radar</span>
        <span className="ml-auto text-[10px] text-muted-foreground">{city}, {state}</span>
      </div>
      <div className="flex-1 relative rounded-lg overflow-hidden min-h-[200px] bg-black">
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {[-1, 0, 1].map(dy => 
            [-1, 0, 1].map(dx => (
              <div key={`${dx}-${dy}`} className="relative">
                <img 
                  src={`https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/${zoom}/${tileX + dx}/${tileY + dy}.png`}
                  className="w-full h-full object-cover"
                  alt=""
                />
                {radarTileUrl && (
                  <img 
                    src={`${radarHost}${radarFrame}/256/${zoom}/${tileX + dx}/${tileY + dy}/2/1_0.png`}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ opacity: 0.7 }}
                    alt=""
                  />
                )}
              </div>
            ))
          )}
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at center, transparent 40%, rgba(0, 0, 0, 0.6) 100%)" }} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[80%] h-[80%] rounded-full" style={{ border: "1px solid rgba(59, 130, 246, 0.2)" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[50%] h-[50%] rounded-full" style={{ border: "1px solid rgba(59, 130, 246, 0.2)" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[20%] h-[20%] rounded-full" style={{ border: "1px solid rgba(59, 130, 246, 0.2)" }} />
        </div>
        <div className="absolute inset-0 animate-radar-sweep pointer-events-none" style={{ transformOrigin: "center center" }}>
          <div className="absolute top-1/2 left-1/2 -translate-y-1/2 h-[2px] origin-left" style={{ width: "40%", background: "linear-gradient(to right, #3b82f6, transparent)" }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full z-10 pointer-events-none" style={{ background: "#3b82f6", boxShadow: "0 0 8px 3px rgba(59, 130, 246, 0.6)" }} />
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
        <span className="text-[9px] text-muted-foreground/60">Live radar</span>
      </div>
    </div>
  );
}

function TrafficCard({ location }: { location: { lat: number; lon: number } }) {
  const { data: trafficData, isLoading } = useQuery({ 
    queryKey: ["/api/traffic/incidents", location.lat, location.lon],
    queryFn: async () => {
      const res = await fetch(`/api/traffic/incidents?lat=${location.lat}&lon=${location.lon}`);
      if (!res.ok) throw new Error("Failed to fetch traffic");
      return res.json();
    },
    refetchInterval: 5 * 60 * 1000,
  });

  const { data: travelData } = useQuery({
    queryKey: ["/api/traffic/travel-time"],
    refetchInterval: 5 * 60 * 1000,
  });

  const travelRoutes = (travelData as any)?.routes || [];
  const incidents = (trafficData?.incidents || []) as any[];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "minor": return "text-emerald-500";
      case "moderate": return "text-yellow-500";
      case "major": return "text-red-500";
      default: return "text-muted-foreground";
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case "minor": return "bg-emerald-500/20";
      case "moderate": return "bg-yellow-500/20";
      case "major": return "bg-red-500/20";
      default: return "bg-muted/40";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Accident": return "Accident";
      case "Road Works": return "Construction";
      case "Road Closed": return "Closed";
      case "Lane Closed": return "Lane Closed";
      case "Jam": return "Congestion";
      default: return type;
    }
  };

  return (
    <div className="mat p-4 h-full flex flex-col overflow-hidden" data-testid="card-traffic">
      <CardHeader icon={Car} title="Highway Conditions" />
      <div className="flex-1 flex flex-col min-h-0">
        {travelRoutes.length > 0 && (
          <div className="mb-2 space-y-1">
            {travelRoutes.map((route: any) => (
              <div key={route.id} className="flex items-center justify-between bg-primary/10 rounded-md px-2 py-1.5" data-testid={`travel-${route.id}`}>
                <span className="text-xs font-medium text-primary">{route.name}</span>
                <div className="flex items-center gap-2">
                  {route.error ? (
                    <span className="text-[10px] text-muted-foreground">{route.error}</span>
                  ) : (
                    <>
                      <span className="text-sm font-bold tabular-nums">{route.travelTimeMinutes}min</span>
                      {route.trafficDelayMinutes > 0 && (
                        <span className="text-[10px] text-yellow-500 font-medium">+{route.trafficDelayMinutes}m delay</span>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="text-[10px] text-muted-foreground/60 mb-1">30-mile radius</div>
        <div className="space-y-1 overflow-y-auto flex-1 pr-1">
          {isLoading ? (
            <div className="text-sm text-muted-foreground text-center py-4">Loading traffic data...</div>
          ) : incidents.length === 0 ? (
            <div className="text-center py-4">
              <div className="text-emerald-500 text-lg font-bold">All Clear</div>
              <div className="text-xs text-muted-foreground mt-1">No incidents reported nearby</div>
            </div>
          ) : (
            incidents.slice(0, 5).map((incident: any) => (
              <div key={incident.id} className={`rounded-md px-2 py-1.5 ${getSeverityBg(incident.severity)}`} data-testid={`incident-${incident.id}`}>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-bold text-primary truncate max-w-[60%]">{incident.highway}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[10px]">{getTypeIcon(incident.type)}</span>
                    {incident.delayMinutes > 0 && (
                      <span className={`text-[10px] font-bold tabular-nums ${getSeverityColor(incident.severity)}`}>
                        +{incident.delayMinutes}m
                      </span>
                    )}
                  </div>
                </div>
                {(incident.from || incident.lengthMiles > 0) && (
                  <div className="text-[9px] text-muted-foreground/70 truncate">
                    {incident.from ? incident.from.split('/')[0] : ''}{incident.lengthMiles > 0 ? ` · ${incident.lengthMiles}mi` : ''}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground/60">
          <span>{trafficData?.updatedAt ? format(new Date(trafficData.updatedAt), "h:mm a") : "—"}</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Minor</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <span>Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span>Major</span>
            </div>
          </div>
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
          const yahooSymbol = idx.symbol === 'DJI' ? '^DJI' : idx.symbol === 'SPX' ? '^GSPC' : idx.symbol === 'NDX' ? '^NDX' : idx.symbol === 'RUT' ? '^RUT' : idx.symbol === 'VIX' ? '^VIX' : idx.symbol;
          return (
            <div 
              key={idx.symbol} 
              className="border border-border/30 rounded-md p-2 text-center cursor-pointer hover:bg-muted/30 transition-colors" 
              onClick={() => {
                const width = 1000;
                const height = 800;
                const left = (window.screen.width - width) / 2;
                const top = (window.screen.height - height) / 2;
                window.open(`https://finance.yahoo.com/quote/${yahooSymbol}`, '_blank', `width=${width},height=${height},left=${left},top=${top},noopener,noreferrer,scrollbars=yes,resizable=yes`);
              }}
              data-testid={`index-${idx.symbol}`}
            >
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
          return (
            <div 
              key={s.symbol} 
              className="flex items-center text-xs gap-2 cursor-pointer hover:bg-muted/30 rounded px-1 -mx-1 transition-colors" 
              onClick={() => {
                const width = 1000;
                const height = 800;
                const left = (window.screen.width - width) / 2;
                const top = (window.screen.height - height) / 2;
                window.open(`https://finance.yahoo.com/quote/${s.symbol}`, '_blank', `width=${width},height=${height},left=${left},top=${top},noopener,noreferrer,scrollbars=yes,resizable=yes`);
              }}
              data-testid={`stock-${s.symbol}`}
            >
              <div className="font-medium shrink-0 w-12 text-right">{s.symbol}</div>
              <div className="text-muted-foreground/60 shrink-0 w-32 truncate">{s.name}</div>
              <div className="flex-1 border-b border-dotted border-muted-foreground/20 mb-1" />
              <div className="flex items-center gap-1 shrink-0">
                <div className="font-medium tabular-nums">${s.price?.toFixed(2) || "—"}</div>
                <div className={`text-[10px] tabular-nums w-14 text-right ${up ? "text-emerald-500" : "text-red-400"}`}>
                  {up ? "+" : ""}{s.changePct?.toFixed(2) || 0}%
                </div>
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
    <div className="mat p-3 h-full flex flex-col overflow-hidden" data-testid="card-forecast">
      <div className="flex items-center gap-2 mb-2">
        <Thermometer className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">10-Day Forecast</span>
        <span className="ml-auto text-[10px] text-muted-foreground">Mooresville, NC</span>
      </div>
      <div className="flex-1 space-y-0.5 overflow-y-auto min-h-0">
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

function NewsCard({ categories }: { categories: string[] }) {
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

  const allHeadlines = (liveNews as any[]) || [];
  const headlines = allHeadlines.filter((n: any) => categories.includes(n.category));

  return (
    <div className="mat p-3" data-testid="card-news">
      <div className="flex items-center gap-2 mb-2">
        <Newspaper className="h-3.5 w-3.5 text-orange-500" />
        <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Headlines</span>
        <span className="ml-auto text-[10px] text-muted-foreground/60">
          {isLoading ? "Loading..." : "Live"}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {headlines.map((n: any, i: number) => (
          <div 
            key={i} 
            onClick={() => {
              const width = 1000;
              const height = 800;
              const left = (window.screen.width - width) / 2;
              const top = (window.screen.height - height) / 2;
              window.open(n.url, '_blank', `width=${width},height=${height},left=${left},top=${top},noopener,noreferrer,scrollbars=yes,resizable=yes`);
            }}
            className="space-y-1 hover:opacity-80 transition-opacity cursor-pointer" 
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
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsModal({ open, onClose, brightness, setBrightness, location, setLocation, newsCategories, setNewsCategories }: { open: boolean; onClose: () => void; brightness: number; setBrightness: (v: number) => void; location: { city: string; state: string; zip: string; lat: number; lon: number }; setLocation: (loc: { city: string; state: string; zip: string; lat: number; lon: number }) => void; newsCategories: string[]; setNewsCategories: (cats: string[]) => void }) {
  const { toast } = useToast();
  const { data: trafficRoutes = [] } = useQuery({ queryKey: ["/api/traffic/routes"] });
  const { data: stocks = [] } = useQuery({ queryKey: ["/api/stocks"] });
  const [tempLocation, setTempLocation] = useState(location);
  const [newRoute, setNewRoute] = useState({ name: "", origin: "", destination: "" });
  const [newStock, setNewStock] = useState({ symbol: "", name: "" });
  const [saving, setSaving] = useState(false);
  const [lookingUpStock, setLookingUpStock] = useState(false);

  const lookupStockSymbol = async (symbol: string) => {
    if (!symbol || symbol.length < 1) return;
    setLookingUpStock(true);
    try {
      const res = await fetch(`/api/stocks/lookup/${symbol}`);
      if (res.ok) {
        const data = await res.json();
        setNewStock(prev => ({ ...prev, name: data.name }));
      }
    } catch (err) {
      console.error("Stock lookup failed:", err);
    } finally {
      setLookingUpStock(false);
    }
  };

  const createRoute = useMutation({
    mutationFn: async (route: { name: string; origin: string; destination: string }) => {
      await apiRequest("POST", "/api/traffic/routes", { ...route, isEnabled: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/traffic/routes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/traffic/travel-time"] });
      setNewRoute({ name: "", origin: "", destination: "" });
    },
  });

  const deleteRoute = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/traffic/routes/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/traffic/routes"] }),
  });

  const createStock = useMutation({
    mutationFn: async (stock: { symbol: string; name: string }) => {
      const res = await apiRequest("POST", "/api/stocks", stock);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stocks/live"] });
      setNewStock({ symbol: "", name: "" });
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
            <TabsTrigger value="traffic" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-traffic">Traffic</TabsTrigger>
            <TabsTrigger value="news" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-news">News</TabsTrigger>
            <TabsTrigger value="stocks" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-stocks">Stocks</TabsTrigger>
            <TabsTrigger value="support" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2" data-testid="tab-support">Support</TabsTrigger>
          </TabsList>

          <TabsContent value="location" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="zip">Zip Code</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="zip"
                    value={tempLocation.zip}
                    onChange={(e) => setTempLocation({ ...tempLocation, zip: e.target.value })}
                    className="bg-muted/50 w-32"
                    placeholder="28117"
                    data-testid="input-zip"
                  />
                  <Button
                    variant="outline"
                    onClick={async () => {
                      if (tempLocation.zip.length === 5) {
                        try {
                          const res = await fetch(`https://api.zippopotam.us/us/${tempLocation.zip}`);
                          if (res.ok) {
                            const data = await res.json();
                            const lat = parseFloat(data.places[0].latitude);
                            const lon = parseFloat(data.places[0].longitude);
                            setTempLocation({
                              ...tempLocation,
                              city: data.places[0]["place name"],
                              state: data.places[0]["state abbreviation"],
                              lat,
                              lon
                            });
                          }
                        } catch (e) {
                          console.error("Zip lookup failed", e);
                        }
                      }
                    }}
                    disabled={tempLocation.zip.length !== 5}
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
                    value={tempLocation.city}
                    readOnly
                    className="bg-muted/30"
                    data-testid="input-city"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={tempLocation.state}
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
                    setLocation(tempLocation);
                    localStorage.setItem('dashboardLocation', JSON.stringify(tempLocation));
                    await new Promise(r => setTimeout(r, 500));
                    setSaving(false);
                    toast({ title: "Location saved", description: `${tempLocation.city}, ${tempLocation.state}` });
                  }}
                  disabled={saving}
                  data-testid="button-save-location"
                >
                  {saving ? "Saved!" : "Save Location"}
                </Button>
              </div>
            </div>
          </TabsContent>

          
          <TabsContent value="traffic" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {(trafficRoutes as any[]).map((route: any) => (
                  <div key={route.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-md">
                    <div className="flex-1">
                      <div className="font-bold text-primary">{route.name}</div>
                      <div className="text-xs text-muted-foreground">{route.origin} → {route.destination}</div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => deleteRoute.mutate(route.id)}
                      disabled={deleteRoute.isPending}
                      data-testid={`button-delete-route-${route.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                {(trafficRoutes as any[]).length === 0 && (
                  <div className="text-sm text-muted-foreground text-center py-4">No routes configured yet.</div>
                )}
              </div>

              <div className="border-t border-border pt-4">
                <Label className="text-sm font-medium">Add New Route</Label>
                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Route Name</Label>
                    <Input
                      value={newRoute.name}
                      onChange={(e) => setNewRoute({ ...newRoute, name: e.target.value })}
                      placeholder="Work Commute"
                      className="bg-muted/50"
                      data-testid="input-new-route-name"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">From</Label>
                    <Input
                      value={newRoute.origin}
                      onChange={(e) => setNewRoute({ ...newRoute, origin: e.target.value })}
                      placeholder="Mooresville, NC"
                      className="bg-muted/50"
                      data-testid="input-new-route-origin"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">To</Label>
                    <Input
                      value={newRoute.destination}
                      onChange={(e) => setNewRoute({ ...newRoute, destination: e.target.value })}
                      placeholder="Charlotte, NC"
                      className="bg-muted/50"
                      data-testid="input-new-route-destination"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-3">
                  <Button
                    onClick={() => createRoute.mutate(newRoute)}
                    disabled={!newRoute.name || !newRoute.origin || !newRoute.destination || createRoute.isPending}
                    className="glow-blue-sm"
                    data-testid="button-add-route"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {createRoute.isPending ? "Adding..." : "Add Route"}
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="news" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>News Categories</Label>
                <p className="text-xs text-muted-foreground">Select which news categories to display</p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {[
                    { label: "Headlines", value: "NEWS" },
                    { label: "Politics", value: "POLITICS" },
                    { label: "Business", value: "ECONOMY" },
                    { label: "Tech", value: "TECH" },
                    { label: "Sports", value: "SPORTS" },
                    { label: "World", value: "WORLD" },
                  ].map((cat) => (
                    <div key={cat.value} className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id={`news-${cat.value}`} 
                        checked={newsCategories.includes(cat.value)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewsCategories([...newsCategories, cat.value]);
                          } else {
                            setNewsCategories(newsCategories.filter(c => c !== cat.value));
                          }
                        }}
                        className="accent-primary" 
                        data-testid={`checkbox-news-${cat.value}`}
                      />
                      <Label htmlFor={`news-${cat.value}`} className="text-sm">{cat.label}</Label>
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
                    <div className="flex gap-1">
                      <Input
                        value={newStock.symbol}
                        onChange={(e) => setNewStock({ ...newStock, symbol: e.target.value.toUpperCase() })}
                        placeholder="AAPL"
                        className="bg-muted/50 w-20"
                        data-testid="input-new-stock-symbol"
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => lookupStockSymbol(newStock.symbol)}
                        disabled={!newStock.symbol || lookingUpStock}
                        data-testid="button-lookup-stock"
                      >
                        {lookingUpStock ? "..." : "Lookup"}
                      </Button>
                    </div>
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
            </div>
          </TabsContent>

          <TabsContent value="support" className="space-y-4 mt-4">
            <div className="flex flex-col items-center justify-center py-8 space-y-6">
              <Heart className="w-16 h-16 text-red-500" />
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold">Support the Developer</h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  If you enjoy using NightDash, consider buying the developer a coffee! Your support helps keep this project alive and growing.
                </p>
              </div>
              <Button
                className="bg-[#008CFF] hover:bg-[#0070CC] text-white px-8 py-3 text-lg font-medium"
                onClick={() => window.open('https://venmo.com/joelpfy160', '_blank', 'noopener,noreferrer')}
                data-testid="button-venmo-support"
              >
                Support on Venmo
              </Button>
              <p className="text-xs text-muted-foreground">@joelpfy160</p>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function Header({ onSettingsClick, brightness, setBrightness, theme, setTheme }: { onSettingsClick: () => void; brightness: number; setBrightness: (v: number) => void; theme: string; setTheme: (v: string) => void }) {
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
        <Sun className="w-3.5 h-3.5 text-primary/50 ml-1" />
        <input
          type="range"
          min="20"
          max="100"
          value={brightness}
          onChange={(e) => setBrightness(Number(e.target.value))}
          className="w-[27rem] h-2 accent-primary cursor-pointer"
          data-testid="slider-brightness-header"
        />
        <span className="text-xs text-muted-foreground ml-2 tabular-nums w-10">{brightness}%</span>
      </div>
      <div className="flex items-center gap-4">
        <button 
          className="text-muted-foreground hover:text-foreground" 
          onClick={() => {
            if (document.fullscreenElement) {
              document.exitFullscreen();
            } else {
              document.documentElement.requestFullscreen();
            }
          }}
          data-testid="button-fullscreen"
        >
          <Maximize className="w-5 h-5" />
        </button>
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


export default function Dashboard() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [showPortraitWarning, setShowPortraitWarning] = useState(false);
  const [portraitDismissed, setPortraitDismissed] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });
  const [location, setLocation] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dashboardLocation');
      if (saved) return JSON.parse(saved);
    }
    return { city: "Mooresville", state: "NC", zip: "28117", lat: 35.58, lon: -80.82 };
  });
  const [newsCategories, setNewsCategories] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('newsCategories');
      if (saved) return JSON.parse(saved);
    }
    return ["NEWS", "POLITICS", "ECONOMY", "TECH", "SPORTS", "WORLD"];
  });
  
  useEffect(() => {
    localStorage.setItem('newsCategories', JSON.stringify(newsCategories));
  }, [newsCategories]);
  
  useEffect(() => {
    const checkOrientation = () => {
      const isPortrait = window.innerHeight > window.innerWidth;
      if (isPortrait && !portraitDismissed) {
        setShowPortraitWarning(true);
      } else if (!isPortrait) {
        setShowPortraitWarning(false);
        setPortraitDismissed(false);
      }
    };
    
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    return () => window.removeEventListener('resize', checkOrientation);
  }, [portraitDismissed]);
  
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
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} brightness={brightness} setBrightness={setBrightness} location={location} setLocation={setLocation} newsCategories={newsCategories} setNewsCategories={setNewsCategories} />
      
      <Dialog open={showPortraitWarning} onOpenChange={(open) => {
        if (!open) {
          setShowPortraitWarning(false);
          setPortraitDismissed(true);
        }
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-orange-500" />
              Landscape Mode Recommended
            </DialogTitle>
            <DialogDescription>
              NightDash is designed for landscape orientation. Please rotate your device or resize your window for the best experience.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end">
            <Button onClick={() => {
              setShowPortraitWarning(false);
              setPortraitDismissed(true);
            }} data-testid="button-dismiss-portrait-warning">
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
            <div className="flex flex-col gap-3" style={{ height: 'calc(100vh - 6rem)' }}>
        {/* Row 1: Time/Calendar | Traffic | Weather | Radar */}
        <div className="grid grid-cols-6 gap-3 flex-1 min-h-0" style={{ maxHeight: '55%' }}>
          <div className="col-span-2 h-full overflow-hidden">
            <TimeCard />
          </div>
          <div className="col-span-1 h-full overflow-hidden">
            <WeatherCard />
          </div>
          <div className="col-span-1 h-full overflow-hidden">
            <TrafficCard location={location} />
          </div>
          <div className="col-span-2 h-full overflow-hidden">
            <RadarCard location={location} />
          </div>
        </div>
        
        {/* Row 2: Headlines | 10-Day Forecast | Markets */}
        <div className="grid grid-cols-6 gap-3 flex-1 min-h-0">
          <div className="col-span-2">
            <NewsCard categories={newsCategories} />
          </div>
          <div className="col-span-2 h-full overflow-hidden">
            <ForecastCard />
          </div>
          <div className="col-span-2 h-full overflow-hidden">
            <MarketsCard />
          </div>
        </div>
      </div>
    </div>
  );
}
