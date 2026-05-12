import { motion } from 'motion/react';
import { 
  CreditCard, 
  ArrowRight, 
  Calendar, 
  History,
  ArrowUpRight,
  Download,
  AlertCircle
} from 'lucide-react';
import { Button } from '../ui/Button';

export default function Repayments() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-primary tracking-tight">Debt Repayments</h1>
          <p className="text-lg text-secondary mt-1">Manage your active loan facilities and settlement history.</p>
        </div>
        <Button className="h-12 px-8">
          Make One-Time Payment
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Payment Summary */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
            <div className="p-8 border-b border-outline-variant bg-surface-container-low/30">
              <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-secondary" />
                Upcoming Payments
              </h2>
              <div className="space-y-4">
                {[
                  { id: 'FAC-7729', due: 'May 16, 2024', amount: '$2,345.50', status: 'Scheduled' },
                  { id: 'FAC-8812', due: 'June 01, 2024', amount: '$12,000.00', status: 'Pending' }
                ].map((payment, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-white border border-outline-variant rounded-xl group hover:border-primary/20 transition-all cursor-pointer">
                    <div className="flex gap-6 items-center">
                      <div className="p-3 bg-surface-container-low rounded-xl">
                        <CreditCard className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">{payment.id}</div>
                        <div className="text-lg font-bold text-primary">Due on {payment.due}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold font-mono text-primary mb-1">{payment.amount}</div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider">
                        {payment.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-8">
              <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                <History className="w-5 h-5 text-secondary" />
                Settlement History
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-outline-variant">
                      <th className="pb-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Date</th>
                      <th className="pb-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Reference</th>
                      <th className="pb-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Amount</th>
                      <th className="pb-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Method</th>
                      <th className="pb-4 text-right text-[10px] font-bold text-secondary uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {[
                      { date: 'Apr 12, 2024', ref: 'SETTL-0092', amount: '$2,345.50', method: 'Wire Transfer' },
                      { date: 'Mar 12, 2024', ref: 'SETTL-0081', amount: '$2,345.50', method: 'Wire Transfer' },
                      { date: 'Feb 12, 2024', ref: 'SETTL-0075', amount: '$2,345.50', method: 'Direct Debit' },
                      { date: 'Jan 28, 2024', ref: 'SETTL-0062', amount: '$50,000.00', method: 'Bulk Settlement' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-surface-container-low transition-colors group">
                        <td className="py-4 text-sm font-semibold text-secondary">{row.date}</td>
                        <td className="py-4 text-sm font-bold text-primary">{row.ref}</td>
                        <td className="py-4 text-sm font-bold font-mono text-primary">{row.amount}</td>
                        <td className="py-4 text-xs font-medium text-secondary">{row.method}</td>
                        <td className="py-4 text-right">
                          <button className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-outline-variant transition-all">
                            <Download className="w-4 h-4 text-secondary hover:text-primary" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary text-on-primary p-8 rounded-2xl shadow-xl">
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-6 border-b border-white/10 pb-4">Principal Remaining</h3>
            <div className="space-y-6">
              <div className="text-4xl font-extrabold font-mono">$1,142,390.00</div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs opacity-70">
                  <span>Interest Accrued (MTD)</span>
                  <span className="font-mono">$4,120.45</span>
                </div>
                <div className="flex justify-between text-xs opacity-70">
                  <span>Total Payments (YTD)</span>
                  <span className="font-mono">$124,500.00</span>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-white/5 border-white/10 text-white hover:bg-white/10 text-xs py-3">
                Download Annual Statement
              </Button>
            </div>
          </div>

          <div className="bg-white border border-outline-variant p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <h4 className="text-sm font-bold">Auto-Pay Active</h4>
            </div>
            <p className="text-xs text-secondary leading-relaxed mb-6">
              Recurring payments are currently enabled for primary facilities via Institutional Wire. Next batch process on May 15, 2024.
            </p>
            <button className="text-xs font-bold text-primary uppercase tracking-widest hover:underline underline-offset-4">
              Manage Auto-Pay Settings
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
