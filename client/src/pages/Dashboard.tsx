import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { StatsCard } from "@/components/StatsCard";
import { AreaChartWidget } from "@/components/AreaChartWidget";
import { WidgetGrid } from "@/components/WidgetGrid";
import { useWidgets } from "@/hooks/use-widgets";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: widgets, isLoading } = useWidgets();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 ml-20 lg:ml-64 transition-all duration-300">
        <Header title="Dashboard" />
        
        <div className="p-6">
          {/* Welcome Section with Unsplash Image */}
          <div className="relative rounded-3xl overflow-hidden mb-8 h-48 md:h-64 shadow-2xl shadow-black/20 group">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
            {/* abstract dark digital landscape */}
            <img 
              src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" 
              alt="Nightly Dashboard Hero" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Welcome back, User</h2>
              <p className="text-gray-200 max-w-lg">Your nightly systems are running optimally. Check out the latest metrics below.</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard 
              title="Total Users" 
              value="12,345" 
              change="+12.5%" 
              trend="up" 
              color="bg-purple-500"
            />
            <StatsCard 
              title="Active Sessions" 
              value="843" 
              change="-2.4%" 
              trend="down" 
              color="bg-blue-500"
            />
            <StatsCard 
              title="Avg. Duration" 
              value="4m 32s" 
              change="+0.8%" 
              trend="up" 
              color="bg-emerald-500"
            />
            <StatsCard 
              title="Bounce Rate" 
              value="42.3%" 
              change="0.0%" 
              trend="neutral" 
              color="bg-orange-500"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <AreaChartWidget className="h-[400px]" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl p-6 border border-border/50 h-[400px] flex flex-col"
            >
              <h3 className="text-lg font-bold font-display mb-4">Recent Activity</h3>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-lg">
                      {i % 2 === 0 ? '🚀' : '⚡'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">System Update v2.{i}</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Dynamic Widgets Section */}
          <div className="mt-8">
            <h3 className="text-xl font-display font-bold mb-4">Your Widgets</h3>
            {isLoading ? (
               <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
            ) : widgets?.length === 0 ? (
              <div className="text-center p-12 bg-card/50 rounded-2xl border border-dashed border-border">
                <p className="text-muted-foreground">No widgets configured yet.</p>
                <button className="mt-4 px-4 py-2 text-primary hover:underline">Add your first widget</button>
              </div>
            ) : (
              <WidgetGrid>
                {widgets?.map((widget) => (
                  <div key={widget.id} className="bg-card p-6 rounded-2xl border border-border/50">
                    <h4 className="font-bold">{widget.title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{widget.type}</p>
                    {/* Render specific widget content based on type */}
                  </div>
                ))}
              </WidgetGrid>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
