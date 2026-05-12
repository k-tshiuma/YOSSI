import { motion } from 'motion/react';
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Link, 
  Key, 
  LogOut,
  ChevronRight,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import React from 'react';

const SettingGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="space-y-4">
    <h3 className="text-[10px] font-bold text-secondary uppercase tracking-widest ml-1">{title}</h3>
    <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm divide-y divide-outline-variant">
      {children}
    </div>
  </div>
);

const SettingItem = ({ icon: Icon, title, description, badge, onClick }: { icon: any; title: string; description: string; badge?: string; onClick?: () => void }) => (
  <div className="p-6 flex items-center justify-between hover:bg-surface-container-low transition-all cursor-pointer group" onClick={onClick}>
    <div className="flex gap-6 items-center">
      <div className="p-3 bg-surface-container-low group-hover:bg-white rounded-xl transition-colors">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h4 className="text-base font-bold text-primary">{title}</h4>
          {badge && (
            <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container text-[8px] font-bold uppercase tracking-wider">
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-secondary font-medium">{description}</p>
      </div>
    </div>
    <ChevronRight className="w-5 h-5 text-outline group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function Settings() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-10 py-4"
    >
      <header>
        <h1 className="text-4xl font-extrabold text-primary tracking-tight">Security & Preferences</h1>
        <p className="text-lg text-secondary mt-1">Configure your institutional identity and security protocols.</p>
      </header>

      <div className="space-y-8">
        <SettingGroup title="Personal Identity">
          <SettingItem 
            icon={User} 
            title="Institutional Profile" 
            description="Manage your verified professional details and entity affiliation."
          />
          <SettingItem 
            icon={Bell} 
            title="Notification Hub" 
            description="Configure real-time alerts for repayments, approvals, and risk updates."
            badge="New"
          />
        </SettingGroup>

        <SettingGroup title="Security Protocols">
          <SettingItem 
            icon={Key} 
            title="Authentication Keys" 
            description="Update your portal password and manage rotating access keys."
          />
          <SettingItem 
            icon={Smartphone} 
            title="Multi-Factor Auth" 
            description="SMS verification is currently active. Configure external authenticator apps."
            badge="Secure"
          />
          <SettingItem 
            icon={ShieldCheck} 
            title="Login History" 
            description="Review recent sessions and active hardware certificates."
          />
        </SettingGroup>

        <SettingGroup title="Compliance & Billing">
          <SettingItem 
            icon={CreditCard} 
            title="Settlement Accounts" 
            description="Link and verify corporate bank accounts for automated disbursements."
          />
          <SettingItem 
            icon={Link} 
            title="API Connections" 
            description="Manage third-party financial data integrations and Webhooks."
          />
        </SettingGroup>

        <div className="pt-6">
          <button className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl border border-outline-variant text-red-500 font-bold hover:bg-red-50 transition-all">
            <LogOut className="w-5 h-5" />
            Sign Out of All Devices
          </button>
        </div>
      </div>
    </motion.div>
  );
}
