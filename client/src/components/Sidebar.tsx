import { Link, useLocation } from "wouter";
import { LayoutDashboard, BarChart3, Settings, Moon, Sun, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-card border-r border-border flex flex-col items-center lg:items-stretch transition-all duration-300 z-50">
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-border">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/25">
          <Moon className="h-5 w-5 text-white" />
        </div>
        <span className="hidden lg:block ml-3 font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
          Nightly<span className="text-primary">Dash</span>
        </span>
      </div>

      <nav className="flex-1 py-6 px-2 lg:px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;
          
          return (
            <Link key={link.href} href={link.href}>
              <div
                className={cn(
                  "flex items-center justify-center lg:justify-start px-3 py-3 rounded-xl cursor-pointer transition-all duration-200 group",
                  isActive
                    ? "bg-primary/10 text-primary shadow-inner"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                <span className={cn("hidden lg:block ml-3 font-medium", isActive && "font-semibold")}>
                  {link.label}
                </span>
                {isActive && (
                  <div className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-lg shadow-primary/50" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-4">
        <button className="w-full flex items-center justify-center lg:justify-start p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="h-5 w-5" />
          <span className="hidden lg:block ml-3 text-sm font-medium">Notifications</span>
        </button>
        <div className="flex items-center justify-center lg:justify-start px-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400" />
          <div className="hidden lg:block ml-3">
            <p className="text-sm font-medium text-foreground">Admin User</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
