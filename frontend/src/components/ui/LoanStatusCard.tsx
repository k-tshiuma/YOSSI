import React from 'react';

export default function LoanStatusCard() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-muted">Current loan</div>
          <div className="text-lg font-bold">Active</div>
        </div>
        <div className="text-right">
          <div className="text-sm">Balance</div>
          <div className="font-semibold">$8,420</div>
        </div>
      </div>
      <div className="mt-3">
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div className="h-2 bg-primary rounded-full" style={{ width: '45%' }} />
        </div>
        <div className="text-xs text-muted mt-2">Repayment progress</div>
      </div>
    </div>
  );
}
