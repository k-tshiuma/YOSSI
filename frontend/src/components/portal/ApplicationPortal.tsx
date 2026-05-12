import { 
  BarChart4, 
  FileText, 
  CreditCard, 
  FolderLock, 
  Settings as SettingsIcon, 
  Headphones, 
  LogOut, 
  Building2,
  Bell,
  CircleHelp,
  ChevronDown,
  ShieldCheck,
  Upload,
  ArrowRight,
  Lock,
  Menu,
  X
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useState, ElementType } from 'react';
import Dashboard from './Dashboard';
import Repayments from './Repayments';
import Documents from './Documents';
import Settings from './Settings';

interface SidebarItemProps {
  icon: ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ icon: LucideIcon, label, active, onClick }: SidebarItemProps) => (
  <div onClick={onClick} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all cursor-pointer group ${
    active 
      ? 'bg-primary-container text-on-primary-container font-bold shadow-sm' 
      : 'text-secondary hover:bg-surface-container-high'
  }`}>
    <LucideIcon className={`w-5 h-5 ${active ? 'text-on-primary-container' : 'text-secondary group-hover:text-primary'}`} />
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </div>
);

export default function ApplicationPortal() {
  const [activeTab, setActiveTab] = useState('Applications');
  const [loanAmount, setLoanAmount] = useState(50000);
  const [duration, setDuration] = useState('24 Months (Preferred)');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex max-w-[1440px] mx-auto min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col h-screen w-64 left-0 sticky bg-surface-container-low border-r border-outline-variant p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl">
            <Building2 className="text-on-primary w-6 h-6" />
          </div>
          <div>
            <div className="text-lg font-bold text-primary leading-tight">Lend2Friend</div>
            <div className="text-[9px] text-secondary tracking-widest uppercase font-bold">Portal Access</div>
          </div>
        </div>

        <nav className="flex-grow space-y-1">
          <SidebarItem icon={BarChart4} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <SidebarItem icon={FileText} label="Applications" active={activeTab === 'Applications'} onClick={() => setActiveTab('Applications')} />
          <SidebarItem icon={CreditCard} label="Repayments" active={activeTab === 'Repayments'} onClick={() => setActiveTab('Repayments')} />
          <SidebarItem icon={FolderLock} label="Documents" active={activeTab === 'Documents'} onClick={() => setActiveTab('Documents')} />
          <SidebarItem icon={SettingsIcon} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>

        <div className="pt-6 border-t border-outline-variant space-y-1">
          <SidebarItem icon={Headphones} label="Support" />
          <SidebarItem icon={LogOut} label="Logout" />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col">
        {/* Top Navbar */}
        <nav className="w-full sticky top-0 bg-surface/80 backdrop-blur-md border-b border-outline-variant z-40 relative">
          <div className="flex justify-between items-center px-8 py-4">
            <div className="flex items-center gap-4">
              <button 
                className="md:hidden p-2 -ml-2 text-primary hover:bg-surface-container-low rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="md:hidden font-bold text-xl text-primary">Lend2Friend</div>
            </div>
            <div className="hidden md:flex gap-8 items-center">
              <span onClick={() => setActiveTab('Dashboard')} className={`text-sm cursor-pointer transition-colors ${activeTab === 'Dashboard' ? 'font-bold text-primary border-b-2 border-primary pb-1' : 'font-medium text-secondary hover:text-primary'}`}>Dashboard</span>
              <span onClick={() => setActiveTab('Applications')} className={`text-sm cursor-pointer transition-colors ${activeTab === 'Applications' ? 'font-bold text-primary border-b-2 border-primary pb-1' : 'font-medium text-secondary hover:text-primary'}`}>Applications</span>
              <span onClick={() => setActiveTab('Repayments')} className={`text-sm cursor-pointer transition-colors ${activeTab === 'Repayments' ? 'font-bold text-primary border-b-2 border-primary pb-1' : 'font-medium text-secondary hover:text-primary'}`}>Repayments</span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-secondary cursor-pointer hover:text-primary transition-colors" />
                <CircleHelp className="w-5 h-5 text-secondary cursor-pointer hover:text-primary transition-colors" />
              </div>
              <div className="h-8 w-px bg-outline-variant"></div>
              <div className="flex items-center gap-3 cursor-pointer group">
                <img 
                  alt="User" 
                  className="w-9 h-9 rounded-full border border-outline-variant object-cover group-hover:ring-2 ring-primary/10 transition-all" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCf-tyzOYI7s1ej9h1WZlpWnI-m802WiMwyAKp4N-yKuZzo8_EkwoWFaJikKsXY_tAC_NCKggew_X-lHqdNXXMz6WvzYfGDNHLg-lgp8AIbvWjm5IHMfStJkcR-v9f8HHILnL6K2b6eYjQr3xT5D4bDQca46HMQBg8eh4shrh4r-XPgloIwNvIVjJguP0IGJ4MPcQjgRGxV-cjCY-RiTJTssfs-E8CJ3kTRhnD8pUFYENIDeGRdiuBbNq8RU3zzGjmpZsAlB6mRyE"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          
          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-outline-variant shadow-lg p-4 z-50">
              <nav className="flex flex-col gap-2">
                {[
                  { id: 'Dashboard', label: 'Dashboard', icon: BarChart4 },
                  { id: 'Applications', label: 'Applications', icon: FileText },
                  { id: 'Repayments', label: 'Repayments', icon: CreditCard },
                  { id: 'Documents', label: 'Documents', icon: FolderLock },
                  { id: 'Settings', label: 'Settings', icon: SettingsIcon },
                ].map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                      activeTab === item.id 
                        ? 'bg-primary-container text-on-primary-container font-bold shadow-sm' 
                        : 'text-secondary hover:bg-surface-container-high'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-on-primary-container' : 'text-secondary'}`} />
                    <span className="text-sm font-bold tracking-wide">{item.label}</span>
                  </div>
                ))}
              </nav>
            </div>
          )}
        </nav>

        <main className="flex-grow p-4 md:p-8 lg:p-12 overflow-y-auto">
          {activeTab === 'Dashboard' && <Dashboard />}
          {activeTab === 'Repayments' && <Repayments />}
          {activeTab === 'Documents' && <Documents />}
          {activeTab === 'Settings' && <Settings />}
          {activeTab === 'Applications' && (
          <div className="max-w-4xl mx-auto">
            <header className="mb-12">
              <h1 className="text-5xl font-extrabold text-primary mb-3 tracking-tight">Underwriting Precision System</h1>
              <p className="text-xl text-secondary">Complete your multi-step verification to initiate the institutional loan assessment process.</p>
            </header>

            {/* Stepper */}
            <div className="flex items-center gap-12 mb-12 border-b border-outline-variant">
              {[
                { n: 1, label: 'Personal Verification', active: true },
                { n: 2, label: 'Income Verification', active: false },
                { n: 3, label: 'Loan Information', active: false },
              ].map((step) => (
                <div key={step.n} className={`pb-6 flex items-center gap-3 ${step.active ? 'border-b-2 border-primary' : ''}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    step.active ? 'bg-primary text-on-primary' : 'border border-outline text-secondary'
                  }`}>
                    {step.n}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${step.active ? 'text-primary' : 'text-secondary'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form Content */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Step 1 */}
                <div 
                  className="bg-white border border-outline-variant rounded-2xl p-8 shadow-sm"
                >
                  <h2 className="text-2xl font-bold text-primary mb-3">Step 1: Identity Authentication</h2>
                  <p className="text-secondary text-sm mb-8 leading-relaxed">
                    Please upload a high-resolution scan of your valid Government ID or Passport. Documents must be clearly legible with no obstructions.
                  </p>
                  
                  <div className="border-2 border-dashed border-outline-variant rounded-2xl p-12 flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container transition-all cursor-pointer group hover:border-primary/20">
                    <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Upload className="text-primary w-8 h-8" />
                    </div>
                    <div className="text-center mb-6">
                      <p className="text-lg font-bold text-primary mb-1">Drag & Drop ID/Passport</p>
                      <p className="text-secondary text-xs font-medium uppercase tracking-wider">Supported formats: JPG, PNG, PDF (Max 10MB)</p>
                    </div>
                    <Button variant="primary" className="h-10 px-8 text-xs font-bold uppercase tracking-widest">
                      Select Files
                    </Button>
                  </div>
                </div>

                {/* Step 2 (Locked) */}
                <div className="bg-white border border-outline-variant rounded-2xl p-8 shadow-sm opacity-50 grayscale select-none relative">
                  <h2 className="text-2xl font-bold text-primary mb-3">Step 2: Income Verification</h2>
                  <p className="text-secondary text-sm mb-8">Upload your last 3 consecutive payslips or a certified income statement.</p>
                  <div className="rounded-xl p-4 bg-surface-container-low flex items-center gap-3 border border-outline-variant/50">
                    <Lock className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-medium text-secondary">Complete Step 1 to unlock this section</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-white border border-outline-variant rounded-2xl p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-primary mb-3">Step 3: Loan Configuration</h2>
                  <div className="space-y-10 mt-10">
                    <div>
                      <label className="block text-[10px] font-bold text-secondary mb-3 uppercase tracking-widest">Desired Loan Amount (USD)</label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 font-mono text-primary font-bold">$</span>
                        <input 
                          className="w-full pl-10 pr-6 py-4 border border-outline-variant rounded-xl font-mono text-xl font-bold focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-all"
                          type="text"
                          value={loanAmount.toLocaleString()}
                          onChange={(e) => setLoanAmount(Number(e.target.value.replace(/,/g, '')))}
                        />
                      </div>
                      <input 
                        className="w-full h-1.5 bg-outline-variant rounded-full appearance-none cursor-pointer mt-8 accent-primary hover:accent-primary/80 transition-all"
                        max="500000"
                        min="5000"
                        step="1000"
                        type="range"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                      />
                      <div className="flex justify-between mt-3 px-1">
                        <span className="text-[10px] text-secondary font-bold font-mono">$5,000</span>
                        <span className="text-[10px] text-secondary font-bold font-mono">$500,000</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-secondary mb-3 uppercase tracking-widest">Repayment Duration</label>
                      <div className="relative group">
                        <select 
                          className="w-full px-6 py-4 bg-white border border-outline-variant rounded-xl text-base font-semibold focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none appearance-none transition-all"
                          value={duration}
                          onChange={(e) => setDuration(e.target.value)}
                        >
                          <option>12 Months (Institutional Standard)</option>
                          <option>24 Months (Preferred)</option>
                          <option>36 Months (Extended)</option>
                          <option>48 Months (Corporate Plan)</option>
                        </select>
                        <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary pointer-events-none transition-transform group-hover:translate-y-[-40%]" />
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4">
                      <div className="relative flex items-center justify-center pt-1">
                        <input className="w-5 h-5 border-2 border-outline-variant rounded-md text-primary focus:ring-primary cursor-pointer transition-all hover:border-primary checked:bg-primary checked:border-primary" type="checkbox" />
                      </div>
                      <p className="text-sm text-secondary leading-relaxed">
                        I hereby certify that all information provided is accurate and I agree to the <a className="text-primary font-bold hover:underline underline-offset-2" href="#">Terms & Conditions</a> and <a className="text-primary font-bold hover:underline underline-offset-2" href="#">Financial Security Disclosure</a>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Summary */}
              <div className="lg:col-span-4 sticky top-28 space-y-6">
                <div className="bg-primary text-on-primary rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                  <h3 className="text-[10px] font-bold mb-8 border-b border-white/10 pb-4 uppercase tracking-widest opacity-80">Estimated Monthly Repayment</h3>
                  <div className="space-y-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-white/60 text-xs font-semibold">Principal & Interest</span>
                      <span className="text-4xl font-extrabold font-mono tracking-tighter">$2,345.50</span>
                    </div>
                    
                    <div className="pt-6 border-t border-white/10 space-y-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-white/60">Interest Rate (APR)</span>
                        <span className="font-mono font-bold tracking-tight">4.25%</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-white/60">Origination Fee</span>
                        <span className="font-mono font-bold tracking-tight">$150.00</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-white/60">Total Repayable</span>
                        <span className="font-mono font-bold tracking-tight">$56,292.00</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button className="w-full h-16 text-lg font-bold group" variant="primary">
                  Submit Loan Request
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>

                <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-3">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="text-secondary w-4 h-4" />
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Secured by Lend2Friend Shield</span>
                  </div>
                  <p className="text-[11px] text-secondary leading-relaxed">
                    Your data is encrypted using AES-256 standards. Our automated underwriting system ensures 100% privacy and rapid institutional processing.
                  </p>
                </div>
              </div>

            </div>
          </div>
          )}
        </main>
        
        {/* Footer */}
        <footer className="w-full bg-surface-container-lowest border-t border-outline-variant pb-8 md:pb-0">
          <div className="flex flex-col md:flex-row justify-between items-center px-8 py-10 max-w-[1440px] mx-auto gap-8">
            <div className="text-center md:text-left space-y-1">
              <div className="text-xs font-extrabold text-primary tracking-widest uppercase">Lend2Friend Financial Systems</div>
              <p className="text-[11px] text-secondary">© 2024 Lend2Friend Financial Systems. Member FDIC. Equal Housing Lender.</p>
            </div>
            <div className="flex gap-8 flex-wrap justify-center lg:gap-10">
              {['Privacy Policy', 'Terms of Service', 'Security Disclosure', 'Contact Us'].map(l => (
                <a key={l} className="text-[11px] font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors" href="#">{l}</a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
