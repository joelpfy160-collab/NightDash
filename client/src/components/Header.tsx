import { Search } from "lucide-react";

export function Header({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-40 glass border-b border-border/50 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">Overview of your nightly metrics</p>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full md:w-64 pl-10 pr-3 py-2 border border-border/50 rounded-xl leading-5 bg-muted/30 text-foreground placeholder-muted-foreground focus:outline-none focus:bg-background focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 sm:text-sm"
            placeholder="Search widgets..."
          />
        </div>
        <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 text-sm">
          Add Widget
        </button>
      </div>
    </header>
  );
}
