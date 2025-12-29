import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  color?: string;
}

export function StatsCard({ title, value, change, trend, color = "bg-primary" }: StatsCardProps) {
  return (
    <div className="group bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden">
      <div className={cn("absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-5 -mr-16 -mt-16 transition-opacity group-hover:opacity-10", color)} />
      
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</h3>
        <button className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md hover:bg-muted">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-display font-bold text-foreground">{value}</span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className={cn(
          "flex items-center text-xs font-semibold px-2 py-1 rounded-full",
          trend === "up" ? "bg-emerald-500/10 text-emerald-500" : 
          trend === "down" ? "bg-rose-500/10 text-rose-500" : 
          "bg-gray-500/10 text-gray-500"
        )}>
          {trend === "up" ? <ArrowUpRight className="h-3 w-3 mr-1" /> : 
           trend === "down" ? <ArrowDownRight className="h-3 w-3 mr-1" /> : null}
          {change}
        </span>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </div>
    </div>
  );
}
