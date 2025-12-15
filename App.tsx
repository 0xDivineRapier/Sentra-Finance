import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { RegulatoryAssistant } from './components/RegulatoryAssistant';
import { LandingPage } from './components/LandingPage';
import { 
  Borrower, KYCStatus, LoanProduct, LoanProductType, 
  Loan, LoanStatus, LedgerEntry, ComplianceError 
} from './types';
import { RATE_CAP_SHORT, RATE_CAP_LONG, SHORT_TERM_DAYS_LIMIT, SQL_DDL_SCRIPT, JAVA_STRATEGY_CODE, PYTHON_ETL_CODE, PYTHON_CREDIT_SCORING_CODE, NODE_SNAP_BI_CODE, WHATSAPP_FLOW_JSON, TERRAFORM_GCP_SCRIPT } from './constants';
import { Plus, AlertTriangle, CheckCircle, FileCode, Search, Trash2, ArrowRightLeft } from 'lucide-react';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // -- MOCK STATE (Simulating PostgreSQL) --
  const [borrowers, setBorrowers] = useState<Borrower[]>([
    { id: '1', name: 'PT Berkah Abadi', verified_monthly_income: 50000000, kyc_status: KYCStatus.VERIFIED },
    { id: '2', name: 'CV Maju Jaya', verified_monthly_income: 15000000, kyc_status: KYCStatus.PENDING },
  ]);

  const [products, setProducts] = useState<LoanProduct[]>([
    { id: '1', code: 'PROD-S-01', max_tenor_days: 90, daily_interest_rate_cap: 0.002, type: LoanProductType.PRODUCTIVE_SHORT },
    { id: '2', code: 'PROD-L-01', max_tenor_days: 365, daily_interest_rate_cap: 0.0008, type: LoanProductType.PRODUCTIVE_LONG },
  ]);

  const [loans, setLoans] = useState<Loan[]>([
    { id: '101', borrower_id: '1', product_id: '1', principal_amount: 10000000, disbursement_date: '2023-10-01', due_date: '2023-12-01', status: LoanStatus.ACTIVE },
  ]);

  const [ledger, setLedger] = useState<LedgerEntry[]>([
    { id: '1', transaction_id: 'TXN-001', account_code: '101-CASH', debit: 0, credit: 10000000, created_at: '2023-10-01 10:00:00' },
    { id: '2', transaction_id: 'TXN-001', account_code: '102-LOAN-RX', debit: 10000000, credit: 0, created_at: '2023-10-01 10:00:00' },
  ]);

  // -- FORM STATES --
  const [newProduct, setNewProduct] = useState<Partial<LoanProduct>>({ type: LoanProductType.PRODUCTIVE_SHORT });
  const [productError, setProductError] = useState<string | null>(null);

  const [newBorrower, setNewBorrower] = useState<Partial<Borrower>>({ kyc_status: KYCStatus.PENDING });
  
  const [newLoan, setNewLoan] = useState<Partial<Loan>>({ status: LoanStatus.ACTIVE });

  // -- BUSINESS LOGIC TRIGGERS --

  const handleAddProduct = () => {
    setProductError(null);
    if (!newProduct.code || !newProduct.max_tenor_days || !newProduct.daily_interest_rate_cap || !newProduct.type) {
      setProductError("All fields are required.");
      return;
    }

    // TRIGGER: Rate Cap Check
    const rate = Number(newProduct.daily_interest_rate_cap);
    const isShort = newProduct.type === LoanProductType.PRODUCTIVE_SHORT;
    const isLong = newProduct.type === LoanProductType.PRODUCTIVE_LONG;

    if (isShort && rate > RATE_CAP_SHORT) {
      setProductError(`POJK Violation: Short-term rate (${rate}) exceeds limit (${RATE_CAP_SHORT})`);
      return;
    }
    if (isLong && rate > RATE_CAP_LONG) {
      setProductError(`POJK Violation: Long-term rate (${rate}) exceeds limit (${RATE_CAP_LONG})`);
      return;
    }

    const product: LoanProduct = {
      id: Math.random().toString(36).substr(2, 9),
      code: newProduct.code,
      max_tenor_days: Number(newProduct.max_tenor_days),
      daily_interest_rate_cap: rate,
      type: newProduct.type
    };

    setProducts([...products, product]);
    setNewProduct({ type: LoanProductType.PRODUCTIVE_SHORT, code: '', max_tenor_days: 0, daily_interest_rate_cap: 0 });
  };

  const handleAddBorrower = () => {
    if (!newBorrower.name || !newBorrower.verified_monthly_income) return;
    setBorrowers([...borrowers, {
      id: Math.random().toString(36).substr(2, 9),
      name: newBorrower.name,
      verified_monthly_income: Number(newBorrower.verified_monthly_income),
      kyc_status: newBorrower.kyc_status || KYCStatus.PENDING
    }]);
    setNewBorrower({ kyc_status: KYCStatus.PENDING, name: '', verified_monthly_income: 0 });
  };

  const handleAddLoan = () => {
    if(!newLoan.borrower_id || !newLoan.product_id || !newLoan.principal_amount || !newLoan.disbursement_date || !newLoan.due_date) return;
    
    const loanId = Math.random().toString(36).substr(2, 9);
    const txnId = `TXN-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    const amount = Number(newLoan.principal_amount);

    // Create Loan
    const loan: Loan = {
      id: loanId,
      borrower_id: newLoan.borrower_id,
      product_id: newLoan.product_id,
      principal_amount: amount,
      disbursement_date: newLoan.disbursement_date,
      due_date: newLoan.due_date,
      status: LoanStatus.ACTIVE
    };

    // Create Ledger Entries (Double Entry Bookkeeping)
    const entry1: LedgerEntry = {
      id: Math.random().toString(36),
      transaction_id: txnId,
      account_code: '101-CASH',
      debit: 0,
      credit: amount,
      created_at: new Date().toISOString()
    };
    const entry2: LedgerEntry = {
      id: Math.random().toString(36),
      transaction_id: txnId,
      account_code: '102-LOAN-RX',
      debit: amount,
      credit: 0,
      created_at: new Date().toISOString()
    };

    setLoans([...loans, loan]);
    setLedger([...ledger, entry1, entry2]);
    setNewLoan({ status: LoanStatus.ACTIVE });
  };

  // -- RENDER HELPERS --

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard loans={loans} products={products} borrowers={borrowers} />;
      case 'borrowers':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Borrower Management</h2>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-semibold text-lg">Add New Borrower</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input 
                  type="text" 
                  placeholder="Entity Name" 
                  className="p-2 border rounded"
                  value={newBorrower.name || ''}
                  onChange={e => setNewBorrower({...newBorrower, name: e.target.value})}
                />
                <input 
                  type="number" 
                  placeholder="Verified Monthly Income (Mandatory)" 
                  className="p-2 border rounded"
                  value={newBorrower.verified_monthly_income || ''}
                  onChange={e => setNewBorrower({...newBorrower, verified_monthly_income: Number(e.target.value)})}
                />
                <select 
                  className="p-2 border rounded"
                  value={newBorrower.kyc_status}
                  onChange={e => setNewBorrower({...newBorrower, kyc_status: e.target.value as KYCStatus})}
                >
                  <option value={KYCStatus.PENDING}>PENDING</option>
                  <option value={KYCStatus.VERIFIED}>VERIFIED</option>
                  <option value={KYCStatus.REJECTED}>REJECTED</option>
                </select>
              </div>
              <button 
                onClick={handleAddBorrower}
                className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 flex items-center gap-2"
              >
                <Plus size={18} /> Add Borrower
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Monthly Income</th>
                    <th className="p-4">KYC Status</th>
                    <th className="p-4 text-right">ID</th>
                  </tr>
                </thead>
                <tbody>
                  {borrowers.map(b => (
                    <tr key={b.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                      <td className="p-4 font-medium text-slate-900">{b.name}</td>
                      <td className="p-4 font-mono text-slate-600">${b.verified_monthly_income.toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          b.kyc_status === KYCStatus.VERIFIED ? 'bg-emerald-100 text-emerald-700' :
                          b.kyc_status === KYCStatus.REJECTED ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {b.kyc_status}
                        </span>
                      </td>
                      <td className="p-4 text-right text-slate-400 font-mono text-xs">{b.id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'products':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Loan Products</h2>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                Create Product <span className="text-xs font-normal text-slate-400 border border-slate-200 px-2 py-0.5 rounded">Rate Cap Trigger Active</span>
              </h3>
              
              {productError && (
                <div className="bg-red-50 text-red-700 p-3 rounded-lg border border-red-200 flex items-center gap-2">
                  <AlertTriangle size={18} />
                  {productError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input 
                  type="text" 
                  placeholder="Code (e.g., SCF-001)" 
                  className="p-2 border rounded"
                  value={newProduct.code || ''}
                  onChange={e => setNewProduct({...newProduct, code: e.target.value})}
                />
                 <select 
                  className="p-2 border rounded"
                  value={newProduct.type}
                  onChange={e => setNewProduct({...newProduct, type: e.target.value as LoanProductType})}
                >
                  <option value={LoanProductType.PRODUCTIVE_SHORT}>Productive Short (Max 180d)</option>
                  <option value={LoanProductType.PRODUCTIVE_LONG}>Productive Long (&gt;180d)</option>
                  <option value={LoanProductType.CONSUMPTIVE}>Consumptive</option>
                </select>
                <input 
                  type="number" 
                  placeholder="Max Tenor (Days)" 
                  className="p-2 border rounded"
                  value={newProduct.max_tenor_days || ''}
                  onChange={e => setNewProduct({...newProduct, max_tenor_days: Number(e.target.value)})}
                />
                <input 
                  type="number" 
                  step="0.0001"
                  placeholder="Daily Interest Rate (0.001 = 0.1%)" 
                  className="p-2 border rounded"
                  value={newProduct.daily_interest_rate_cap || ''}
                  onChange={e => setNewProduct({...newProduct, daily_interest_rate_cap: Number(e.target.value)})}
                />
              </div>
              <div className="text-xs text-slate-500">
                Regulatory Limit: Short &le; {RATE_CAP_SHORT}, Long &le; {RATE_CAP_LONG}
              </div>
              <button 
                onClick={handleAddProduct}
                className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 flex items-center gap-2"
              >
                <Plus size={18} /> Create Product
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map(p => (
                <div key={p.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg text-slate-800">{p.code}</h4>
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">{p.type.replace('PRODUCTIVE_', '')}</span>
                  </div>
                  <div className="text-sm text-slate-600 space-y-1">
                    <p>Max Tenor: <span className="font-semibold">{p.max_tenor_days} days</span></p>
                    <p>Rate Cap: <span className="font-semibold text-emerald-600">{p.daily_interest_rate_cap}</span> / day</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'loans':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Loan Origination</h2>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-semibold text-lg">Create New Loan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select 
                  className="p-2 border rounded"
                  value={newLoan.borrower_id || ''}
                  onChange={e => setNewLoan({...newLoan, borrower_id: e.target.value})}
                >
                  <option value="">Select Borrower</option>
                  {borrowers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <select 
                  className="p-2 border rounded"
                  value={newLoan.product_id || ''}
                  onChange={e => setNewLoan({...newLoan, product_id: e.target.value})}
                >
                  <option value="">Select Product</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.code} ({p.daily_interest_rate_cap})</option>)}
                </select>
                <input 
                  type="number"
                  placeholder="Principal Amount"
                  className="p-2 border rounded"
                  value={newLoan.principal_amount || ''}
                  onChange={e => setNewLoan({...newLoan, principal_amount: Number(e.target.value)})}
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="date" className="p-2 border rounded" onChange={e => setNewLoan({...newLoan, disbursement_date: e.target.value})} />
                  <input type="date" className="p-2 border rounded" onChange={e => setNewLoan({...newLoan, due_date: e.target.value})} />
                </div>
              </div>
              <div className="p-3 bg-blue-50 text-blue-800 rounded text-sm flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5" />
                <div>
                  <strong>Economic Benefit Cap (POJK):</strong> The system will automatically cap late fees/penalties to 100% of the Principal Amount (${Number(newLoan.principal_amount || 0).toLocaleString()}).
                </div>
              </div>
              <button 
                onClick={handleAddLoan}
                className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 flex items-center gap-2"
              >
                <Plus size={18} /> Disburse Loan
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
               <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="p-4">Loan ID</th>
                    <th className="p-4">Borrower</th>
                    <th className="p-4">Principal</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Due Date</th>
                    <th className="p-4">Max Penalty Cap</th>
                  </tr>
                </thead>
                <tbody>
                  {loans.map(l => {
                    const borrower = borrowers.find(b => b.id === l.borrower_id);
                    return (
                      <tr key={l.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                        <td className="p-4 font-mono text-xs">{l.id}</td>
                        <td className="p-4 font-medium">{borrower?.name || 'Unknown'}</td>
                        <td className="p-4 font-mono">${l.principal_amount.toLocaleString()}</td>
                        <td className="p-4">
                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            l.status === LoanStatus.ACTIVE ? 'bg-blue-100 text-blue-700' :
                            l.status === LoanStatus.PAID ? 'bg-emerald-100 text-emerald-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {l.status}
                          </span>
                        </td>
                        <td className="p-4 text-slate-600">{l.due_date}</td>
                        <td className="p-4 text-xs text-slate-500">Max ${l.principal_amount.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'ledger':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">General Ledger</h2>
             <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
               <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">Txn ID</th>
                    <th className="p-4">Account Code</th>
                    <th className="p-4 text-right text-emerald-600">Debit</th>
                    <th className="p-4 text-right text-red-600">Credit</th>
                  </tr>
                </thead>
                <tbody>
                  {ledger.map(entry => (
                     <tr key={entry.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                        <td className="p-4 text-slate-500 text-xs">{entry.created_at}</td>
                        <td className="p-4 font-mono text-xs">{entry.transaction_id}</td>
                        <td className="p-4 font-mono font-medium">{entry.account_code}</td>
                        <td className="p-4 text-right font-mono text-emerald-600">{entry.debit > 0 ? `$${entry.debit.toLocaleString()}` : '-'}</td>
                        <td className="p-4 text-right font-mono text-red-600">{entry.credit > 0 ? `$${entry.credit.toLocaleString()}` : '-'}</td>
                     </tr>
                  ))}
                </tbody>
              </table>
             </div>
          </div>
        );

      case 'ddl':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Database Schema (DDL)</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(SQL_DDL_SCRIPT)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy to Clipboard
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2">schema.sql</span>
              </div>
              <pre className="p-6 text-emerald-400 font-mono text-sm overflow-auto h-[500px]">
                {SQL_DDL_SCRIPT}
              </pre>
            </div>
          </div>
        );

      case 'backend':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Java Spring Boot Specs</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(JAVA_STRATEGY_CODE)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy Java Code
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="ml-2">InterestRateStrategy.java</span>
              </div>
              <pre className="p-6 text-blue-300 font-mono text-sm overflow-auto h-[500px]">
                {JAVA_STRATEGY_CODE}
              </pre>
            </div>
          </div>
        );

      case 'etl':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Python ETL Pipeline</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(PYTHON_ETL_CODE)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy Python Code
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-blue-400" />
                <span className="ml-2">etl_pipeline.py</span>
              </div>
              <pre className="p-6 text-yellow-100 font-mono text-sm overflow-auto h-[500px]">
                {PYTHON_ETL_CODE}
              </pre>
            </div>
          </div>
        );

      case 'scoring':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Data Science: Credit Scoring</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(PYTHON_CREDIT_SCORING_CODE)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy Model Code
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <div className="w-3 h-3 rounded-full bg-pink-500" />
                <span className="ml-2">credit_model.py</span>
              </div>
              <pre className="p-6 text-purple-200 font-mono text-sm overflow-auto h-[500px]">
                {PYTHON_CREDIT_SCORING_CODE}
              </pre>
            </div>
          </div>
        );

      case 'infrastructure':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Infrastructure (GCP Terraform)</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(TERRAFORM_GCP_SCRIPT)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy HCL Code
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="ml-2">main.tf</span>
              </div>
              <pre className="p-6 text-indigo-300 font-mono text-sm overflow-auto h-[500px]">
                {TERRAFORM_GCP_SCRIPT}
              </pre>
            </div>
          </div>
        );
      
      case 'whatsapp':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">WhatsApp Flow Definition</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(WHATSAPP_FLOW_JSON)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy JSON
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2">flow.json</span>
              </div>
              <pre className="p-6 text-green-300 font-mono text-sm overflow-auto h-[500px]">
                {WHATSAPP_FLOW_JSON}
              </pre>
            </div>
          </div>
        );

      case 'snap':
        return (
          <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">SNAP BI Open API Security</h2>
              <button 
                onClick={() => navigator.clipboard.writeText(NODE_SNAP_BI_CODE)}
                className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-2 rounded text-slate-700 flex items-center gap-2"
              >
                <FileCode size={16} /> Copy Node.js Code
              </button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 border-b border-slate-700 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="w-3 h-3 rounded-full bg-teal-500" />
                <span className="ml-2">snap_signature.ts</span>
              </div>
              <pre className="p-6 text-green-300 font-mono text-sm overflow-auto h-[500px]">
                {NODE_SNAP_BI_CODE}
              </pre>
            </div>
          </div>
        );

        case 'assistant':
            return <RegulatoryAssistant contextData={`Active Loans: ${loans.length}, Total Principal: ${loans.reduce((acc,l)=>acc+l.principal_amount,0)}, Active Products: ${products.length}`} />;

      default:
        return <div>Select a tab</div>;
    }
  };

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="ml-64 flex-1 p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;