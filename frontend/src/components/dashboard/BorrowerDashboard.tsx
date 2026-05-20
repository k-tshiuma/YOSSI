import React from 'react';
import KpiCard from '../ui/KpiCard';
import LoanStatusCard from '../ui/LoanStatusCard';

export default function BorrowerDashboard() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Applications</h1>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg">Apply</button>
          <button className="px-4 py-2 border rounded-lg">Repayments</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <LoanStatusCard />
        <KpiCard title="Loan balance" value="$8,420" subtitle="Current balance" />
        <KpiCard title="Next payment" value="$420" subtitle="Due in 3 days" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-white p-4 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Active Applications</h2>
          <p className="text-sm text-muted">You have 1 active application. Click it to continue.</p>
        </section>

        <aside className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold mb-2">Quick Actions</h3>
          <ul className="space-y-2 text-sm">
            <li><button className="text-primary">Apply</button></li>
            <li><button className="text-primary">Upload documents</button></li>
            <li><button className="text-primary">Contact support</button></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
