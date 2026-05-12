import { motion } from 'motion/react';
import { Shield, Lock } from 'lucide-react';
import { Button } from '../ui/Button';

interface AuthPageProps {
  onLogin: () => void;
}

export default function AuthPage({ onLogin }: AuthPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center py-12 px-4 md:px-8 lg:px-0">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column - Branding & Info */}
          <div className="hidden lg:flex lg:col-span-6 flex-col gap-8 pr-12">
            <div className="flex items-center gap-3">
              <Shield className="text-primary w-10 h-10" />
              <h1 className="text-3xl font-bold text-primary tracking-tight">LendCore</h1>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-5xl font-extrabold leading-[1.1] text-on-surface tracking-tight">
                Institutional-grade underwriting at your fingertips.
              </h2>
              <p className="text-lg text-secondary max-w-md">
                Access your secure financial dashboard to manage high-stakes commercial loans with precision and real-time data transparency.
              </p>
            </div>
            
            <div className="relative w-full aspect-square max-w-[480px] rounded-2xl overflow-hidden ghost-border ambient-shadow">
              <img 
                alt="Financial District Office" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDerEUH_vig-NOHjRqk2MH4wdU04KvszyH85uMgtRRTr3d2AGoEjyb4l72dYgvDl1DSATM7aPG1EydTxJKRrg8ky4Z2Xk6_NWfTY0zqty_TGKVUq6GTgFVzM6w2fZSC2pdiVEONvzae4NvJVBjakgzyJrT46eDZdMWXxXXhtCVxDKesNebPMxM5nN75U4fMw3cAndeO23RLFssv8Pd6Sn4Q4B3djxQT-wLrtVYGXLpo__dSS7EXNaMy2VPmLDbs_bdU-A43kDmjzR8"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-xl ghost-border">
                <div className="flex items-center gap-2 mb-1">
                  <Lock className="text-primary w-5 h-5" />
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">Secure Session Active</span>
                </div>
                <p className="text-sm text-secondary">Advanced 256-bit encryption protocols are monitoring this entry point.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Login Form */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full max-w-[460px] bg-white p-8 md:p-10 rounded-2xl ghost-border ambient-shadow flex flex-col gap-8"
            >
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-on-surface">Sign In</h3>
                  <div className="flex gap-2 items-center px-3 py-1 bg-surface-container-low rounded-full ghost-border">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">SYSTEMS ONLINE</span>
                  </div>
                </div>
                <p className="text-sm text-secondary">Select your entry method to access the portal.</p>
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-3 gap-1 p-1 bg-surface-container-low rounded-xl ghost-border">
                <button className="py-2.5 rounded-lg text-xs font-bold text-on-primary bg-primary shadow-sm">CUSTOMER</button>
                <button className="py-2.5 rounded-lg text-xs font-bold text-secondary hover:bg-white transition-all">OFFICER</button>
                <button className="py-2.5 rounded-lg text-xs font-bold text-secondary hover:bg-white transition-all">ADMIN</button>
              </div>

              <div className="flex flex-col gap-4">
                <Button variant="outline" className="w-full h-12 gap-3" onClick={onLogin}>
                  <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google Logo" />
                  Continue with Google
                </Button>
              </div>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink mx-4 text-[10px] font-bold text-secondary uppercase tracking-widest px-2">OR EMAIL ACCESS</span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>

              <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-secondary ml-1 tracking-wider">OFFICIAL EMAIL</label>
                  <input 
                    className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none focus:ring-2 focus:ring-primary/5 focus:border-primary transition-all text-on-surface placeholder:text-outline"
                    placeholder="name@institution.com"
                    type="email"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-secondary ml-1 tracking-wider">PASSWORD</label>
                    <a className="text-[10px] font-bold text-primary hover:underline hover:underline-offset-2" href="#">FORGOT?</a>
                  </div>
                  <input 
                    className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none focus:ring-2 focus:ring-primary/5 focus:border-primary transition-all text-on-surface"
                    placeholder="••••••••"
                    type="password"
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low border border-dashed border-outline-variant">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-secondary tracking-wider">AUTHENTICATION METHOD</span>
                    <span className="text-sm text-on-surface font-semibold">Enable SMS Verification</span>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input className="sr-only peer" type="checkbox" defaultChecked />
                    <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </div>
                </div>

                <Button className="w-full h-14 text-lg font-bold" type="submit">
                  Sign In to Portal
                </Button>
              </form>

              <div className="pt-2 border-t border-outline-variant flex flex-col gap-4 items-center">
                <p className="text-sm text-secondary">
                  Don't have an account? <a className="text-primary font-bold hover:underline" href="#">Apply for Access</a>
                </p>
                <div className="flex items-center gap-2 grayscale brightness-110 opacity-70">
                  <Shield className="w-4 h-4 text-secondary" />
                  <span className="text-[9px] font-bold text-secondary uppercase tracking-widest">IDENTITY VERIFIED BY LENDCORE PROTOCOL</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </main>

      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <span className="text-xs font-extrabold text-primary tracking-widest uppercase">LENDCORE FINANCIAL SYSTEMS</span>
            <p className="text-xs text-secondary text-center md:text-left">© 2024 LendCore Financial Systems. Member FDIC. Equal Housing Lender.</p>
          </div>
          <div className="flex gap-8 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Service', 'Security Disclosure', 'Contact Us'].map(link => (
              <a key={link} className="text-xs font-medium text-secondary hover:text-on-surface transition-colors" href="#">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
