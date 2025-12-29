import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 2000 },
  { name: 'Apr', sales: 2780 },
  { name: 'May', sales: 1890 },
  { name: 'Jun', sales: 2390 },
];

export default function Analytics() {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 ml-20 lg:ml-64 transition-all duration-300">
        <Header title="Analytics" />
        <div className="p-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-card p-6 rounded-2xl border border-border/50">
               <h3 className="text-lg font-bold font-display mb-6">Revenue Growth</h3>
               <div className="h-[300px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={data}>
                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} />
                     <Tooltip 
                       contentStyle={{ 
                         backgroundColor: 'hsl(var(--card))', 
                         border: '1px solid hsl(var(--border))',
                         borderRadius: '8px' 
                       }}
                       cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
                     />
                     <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                   </BarChart>
                 </ResponsiveContainer>
               </div>
            </div>
            
            <div className="bg-card p-6 rounded-2xl border border-border/50 flex flex-col justify-center items-center text-center">
               <div className="h-32 w-32 rounded-full border-8 border-primary/20 border-t-primary flex items-center justify-center mb-4">
                 <span className="text-3xl font-bold">84%</span>
               </div>
               <h3 className="text-xl font-bold font-display">Goal Completion</h3>
               <p className="text-muted-foreground mt-2">You are ahead of schedule this month.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
