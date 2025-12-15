import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Loan, LoanProduct, Borrower } from '../types';

interface DashboardProps {
  loans: Loan[];
  products: LoanProduct[];
  borrowers: Borrower[];
}

export const Dashboard: React.FC<DashboardProps> = ({ loans, products, borrowers }) => {
  const totalPrincipal = loans.reduce((acc, loan) => acc + loan.principal_amount, 0);
  const activeLoans = loans.filter(l => l.status === 'ACTIVE').length;
  
  // Prepare chart data
  const statusData = [
    { name: 'Active', value: loans.filter(l => l.status === 'ACTIVE').length },
    { name: 'Paid', value: loans.filter(l => l.status === 'PAID').length },
    { name: 'Default', value: loans.filter(l => l.status === 'DEFAULTED').length },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#ef4444'];

  const productDistribution = products.map(p => ({
    name: p.code,
    loans: loans.filter(l => l.product_id === p.id).length
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Executive Summary</h2>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Total Disbursement</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            ${totalPrincipal.toLocaleString()}
          </p>
          <div className="mt-2 text-xs text-emerald-600 font-medium">+12.5% from last month</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Active Borrowers</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {borrowers.length}
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Active Loans</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {activeLoans}
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Compliance Score</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            100%
          </p>
          <div className="mt-2 text-xs text-slate-400">OJK POJK 19/2025</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loan Status Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Loan Portfolio Health</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {statusData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                <span className="text-sm text-slate-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product Volume Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Loans by Product</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="loans" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};