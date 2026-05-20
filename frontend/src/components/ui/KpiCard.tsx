import React from 'react';

export default function KpiCard({ title, value, subtitle }: { title?: string; value: string; subtitle?: string }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      {title && <div className="text-sm text-muted">{title}</div>}
      <div className="text-2xl font-bold mt-1">{value}</div>
      {subtitle && <div className="text-xs text-muted">{subtitle}</div>}
    </div>
  );
}
