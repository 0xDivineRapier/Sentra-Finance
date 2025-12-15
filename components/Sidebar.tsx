import React from 'react';
import { LayoutDashboard, Users, Package, FileText, Database, Bot, Code, Workflow, Brain, ShieldCheck, MessageSquare, Cloud } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'borrowers', label: 'Borrowers', icon: Users },
    { id: 'products', label: 'Loan Products', icon: Package },
    { id: 'loans', label: 'Active Loans', icon: FileText },
    { id: 'ledger', label: 'Ledger Entries', icon: Database },
    { id: 'ddl', label: 'DDL Export', icon: FileText },
    { id: 'backend', label: 'Java Specs', icon: Code },
    { id: 'etl', label: 'Python ETL', icon: Workflow },
    { id: 'scoring', label: 'Credit Model', icon: Brain },
    { id: 'infrastructure', label: 'Infrastructure', icon: Cloud },
    { id: 'whatsapp', label: 'WhatsApp Flow', icon: MessageSquare },
    { id: 'snap', label: 'SNAP Security', icon: ShieldCheck },
    { id: 'assistant', label: 'AI Compliance', icon: Bot },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-100 flex flex-col h-screen fixed left-0 top-0 border-r border-slate-800">
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight text-white">Sentra<span className="text-emerald-400">Finance</span></h1>
        <p className="text-xs text-slate-400 mt-1">POJK 19/2025 Compliant</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">
            SA
          </div>
          <div>
            <p className="text-sm font-medium">System Admin</p>
            <p className="text-xs text-slate-500">View Only</p>
          </div>
        </div>
      </div>
    </div>
  );
};