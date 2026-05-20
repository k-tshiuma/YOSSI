import React from 'react';
import KpiCard from '../ui/KpiCard';

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-3">
          <input className="px-3 py-2 border rounded-md" placeholder="Search applicants" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KpiCard title="Total Lent" value="$1,240,320" />
        <KpiCard title="Amount Repaid" value="$840,120" />
        <KpiCard title="Outstanding" value="$400,200" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-white p-4 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Pending Applications</h2>
          <p className="text-sm text-muted">Table placeholder — implement server-driven table.</p>
        </section>

        <aside className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold mb-2">Actions</h3>
          <ul className="space-y-2 text-sm">
            <li><button className="text-primary">Bulk approve</button></li>
            <li><button className="text-primary">Export CSV</button></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
