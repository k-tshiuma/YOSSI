import { motion } from 'motion/react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FileText
} from 'lucide-react';

const StatCard = ({ title, value, change, trend }: { title: string; value: string; change: string; trend: 'up' | 'down' }) => (
  <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm h-full">
    <div className="flex justify-between items-start mb-4">
      <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{title}</span>
      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold ${
        trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
      }`}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {change}
      </div>
    </div>
    <div className="text-3xl font-extrabold text-primary font-mono tracking-tight">{value}</div>
  </div>
);

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-4xl font-extrabold text-primary tracking-tight">Institutional Overview</h1>
        <p className="text-lg text-secondary mt-1">Real-time metrics for your commercial credit facilities.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Facilities" value="$1.24M" change="+12.5%" trend="up" />
        <StatCard title="Average APR" value="4.85%" change="-0.2%" trend="down" />
        <StatCard title="Next Due" value="$24.5k" change="In 4 days" trend="up" />
        <StatCard title="Credit Utilization" value="64%" change="+2.1%" trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-outline-variant shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-lg">Repayment Performance</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-surface-container-low rounded-lg text-xs font-bold text-secondary cursor-pointer hover:bg-surface-container-high transition-colors">6M</span>
              <span className="px-3 py-1 bg-primary text-on-primary rounded-lg text-xs font-bold cursor-pointer">1Y</span>
            </div>
          </div>
          <div className="h-[300px] w-full bg-surface-container-low/50 rounded-xl border border-dashed border-outline-variant flex items-center justify-center relative overflow-hidden">
             {/* Simple visualization with CSS */}
             <div className="absolute inset-x-0 bottom-0 h-full flex items-end justify-around px-8 pb-4">
                {[40, 60, 45, 80, 55, 90, 75, 45, 65, 85, 70, 95].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.05 }}
                    className="w-4 bg-primary/10 rounded-t-sm hover:bg-primary/30 transition-colors cursor-pointer"
                  />
                ))}
             </div>
             <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-outline uppercase tracking-widest bg-white/80 px-4 py-2 rounded-full border border-outline-variant">Interactive Performance Data</span>
             </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-8 rounded-2xl border border-outline-variant shadow-sm h-full">
          <h3 className="font-bold text-lg mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { type: 'payment', title: 'Payment Confirmed', date: '2 hours ago', icon: CheckCircle2, color: 'text-green-600', amount: '-$12,450.00' },
              { type: 'review', title: 'Application in Review', date: 'Yesterday', icon: Clock, color: 'text-blue-600', amount: '$50,000.00' },
              { type: 'alert', title: 'Credit Limit Increased', date: '3 days ago', icon: TrendingUp, color: 'text-primary', amount: '+$100k' },
              { type: 'issue', title: 'Document Required', date: '1 week ago', icon: AlertCircle, color: 'text-red-500', amount: 'Identity' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 pb-4 border-b border-outline-variant last:border-0 last:pb-0">
                <div className={`p-2 rounded-lg bg-surface-container-low ${item.color}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-primary">{item.title}</h4>
                    <span className="text-[10px] font-bold font-mono text-secondary">{item.amount}</span>
                  </div>
                  <p className="text-[10px] text-secondary lowercase font-medium">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-surface-container-low hover:bg-surface-container-high transition-colors text-[10px] font-bold uppercase tracking-widest text-primary rounded-xl">
            View All Events
          </button>
        </div>
      </div>
    </motion.div>
  );
}
