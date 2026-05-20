import { useState } from 'react';
import { Shield, Lock } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const { login, user, register } = useAuth() as any;
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      login(email, password);
      // Notice: Redirection is handled in App.tsx routing logic, or we can do it here:
      // if user login is successful, context updates. App.tsx will redirect.
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center py-12 px-4 md:px-8 lg:px-0">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column - Branding & Info */}
          <div className="hidden lg:flex lg:col-span-6 flex-col gap-8 pr-12">
            <div className="flex items-center gap-3">
              <Shield className="text-primary w-10 h-10" />
              <h1 className="text-3xl font-bold text-primary tracking-tight">Lend2Friend</h1>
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
            <div 
              className="w-full max-w-[460px] bg-white p-8 md:p-10 rounded-2xl ghost-border ambient-shadow flex flex-col gap-8 transition-all duration-500"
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

              {/* Mode Toggle: Sign In / Register */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-surface-container-low rounded-xl ghost-border">
                <button
                  type="button"
                  onClick={() => setIsRegister(false)}
                  className={`py-2.5 rounded-lg text-sm font-bold transition-all ${!isRegister ? 'text-on-primary bg-primary shadow-sm' : 'text-secondary hover:bg-white'}`}>
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setIsRegister(true)}
                  className={`py-2.5 rounded-lg text-sm font-bold transition-all ${isRegister ? 'text-on-primary bg-primary shadow-sm' : 'text-secondary hover:bg-white'}`}>
                  Register
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <Button variant="outline" className="w-full h-12 gap-3" onClick={() => login("admin@lend2friend.eco", "123456")}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                  </svg>
                  Continue with Google
                </Button>
              </div>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink mx-4 text-[10px] font-bold text-secondary uppercase tracking-widest px-2">OR EMAIL ACCESS</span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>

              {!isRegister ? (
                <form className="flex flex-col gap-6" onSubmit={handleLogin}>
                  {error && <div className="text-red-500 text-sm font-bold bg-red-50 p-3 rounded-lg border border-red-200">{error}</div>}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-secondary ml-1 tracking-wider">EMAIL</label>
                    <input
                      className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none focus:ring-2 focus:ring-primary/5 focus:border-primary transition-all text-on-surface placeholder:text-outline"
                      placeholder="name@institution.com"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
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
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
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
              ) : (
                <form className="flex flex-col gap-4" onSubmit={(e) => {
                  e.preventDefault();
                  setError('');
                  if (password !== confirmPassword) {
                    setError('Passwords do not match');
                    return;
                  }
                  try {
                    register({ firstName, middleName, lastName, email, phone, password });
                  } catch (err: any) {
                    setError(err.message || 'Registration failed');
                  }
                }}>
                  {error && <div className="text-red-500 text-sm font-bold bg-red-50 p-3 rounded-lg border border-red-200">{error}</div>}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                      placeholder="First name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                    <input
                      className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                      placeholder="Middle name"
                      value={middleName}
                      onChange={(e) => setMiddleName(e.target.value)}
                    />
                    <input
                      className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                      placeholder="Last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>

                  <input
                    className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <input
                    className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                    placeholder="Phone number"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                      placeholder="Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <input
                      className="w-full px-4 py-3 rounded-xl ghost-border focus:outline-none"
                      placeholder="Confirm password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>

                  <Button className="w-full h-14 text-lg font-bold" type="submit">
                    Create Account
                  </Button>
                </form>
              )}

              <div className="pt-2 border-t border-outline-variant flex flex-col gap-4 items-center">
                <p className="text-sm text-secondary">
                  {isRegister ? (
                    <>Already have an account? <button type="button" onClick={() => setIsRegister(false)} className="text-primary font-bold hover:underline">Sign In</button></>
                  ) : (
                    <>Don't have an account? <button type="button" onClick={() => setIsRegister(true)} className="text-primary font-bold hover:underline">Register</button></>
                  )}
                </p>
                <div className="flex items-center gap-2 grayscale brightness-110 opacity-70">
                  <Shield className="w-4 h-4 text-secondary" />
                  <span className="text-[9px] font-bold text-secondary uppercase tracking-widest">IDENTITY VERIFIED BY LEND2FRIEND PROTOCOL</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <span className="text-xs font-extrabold text-primary tracking-widest uppercase">LEND2FRIEND FINANCIAL SYSTEMS</span>
            <p className="text-xs text-secondary text-center md:text-left">© 2024 Lend2Friend Financial Systems. Member FDIC. Equal Housing Lender.</p>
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
