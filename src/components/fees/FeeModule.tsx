import React, { useState } from 'react';
import {
  CreditCard,
  FileText,
  CheckCircle2,
  AlertCircle,
  Download,
  Printer,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { ExportService } from '../../services/exportService';

export const FeeModule: React.FC = () => {
  const { currentUser, role } = useAuth();
  const { feeStructure, payments, recordDemoPayment } = useHostel();

  const isStaff = role === 'admin' || role === 'warden';

  // Demo Payment Modal
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState<number>(6000);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'NetBanking' | 'Card' | 'Cash (Office)'>('UPI');
  const [paidReceipt, setPaidReceipt] = useState<any | null>(null);

  // Student specific payments
  const studentPayments = payments.filter(
    p => isStaff || p.studentId === currentUser?.id
  );

  const totalPaid = studentPayments
    .filter(p => p.status === 'success')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalApplicable = feeStructure.totalAmount || 56000;
  const balanceDue = Math.max(0, totalApplicable - totalPaid);

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const receipt = recordDemoPayment({
      studentId: currentUser.id,
      studentName: currentUser.name,
      roomNumber: currentUser.roomNumber || 'B-204',
      amount: Number(payAmount),
      paymentMethod,
    });

    setPaidReceipt(receipt);
  };

  const handlePrintReceipt = (p: any) => {
    ExportService.printReport(
      `Official Hostel Fee Receipt - ${p.receiptNumber}`,
      `
      <div style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;">
        <p><strong>Receipt Number:</strong> ${p.receiptNumber}</p>
        <p><strong>Transaction Ref:</strong> ${p.transactionRef}</p>
        <p><strong>Resident Student:</strong> ${p.studentName} (Room ${p.roomNumber})</p>
        <p><strong>Date & Time:</strong> ${new Date(p.paidAt).toLocaleString()}</p>
        <p><strong>Payment Mode:</strong> ${p.paymentMethod}</p>
        <hr style="margin: 16px 0; border: none; border-top: 1px solid #e2e8f0;" />
        <table style="width: 100%; text-align: left;">
          <tr><th>Item Description</th><th>Amount (INR)</th></tr>
          <tr><td>Hostel Room Accommodations</td><td>₹${p.breakdown.roomRent.toLocaleString('en-IN')}</td></tr>
          <tr><td>Mess & Boarding Charges</td><td>₹${p.breakdown.messCharges.toLocaleString('en-IN')}</td></tr>
          <tr><td>Utilities & High-Speed Connectivity</td><td>₹${p.breakdown.utilities.toLocaleString('en-IN')}</td></tr>
          <tr style="font-weight: bold; background: #f8fafc;"><td>Total Amount Paid:</td><td>₹${p.amount.toLocaleString('en-IN')}</td></tr>
        </table>
        <p style="margin-top: 24px; color: #15803d; font-weight: bold;">✓ Status: PAYMENT VERIFIED & SETTLED</p>
      </div>
      `
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-purple-600" />
            <span>Fees, Ledger & Payment Management</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Itemized semester fee structures, verified payment logs, and official electronic receipts
          </p>
        </div>

        <div className="flex items-center gap-2">
          {balanceDue > 0 && !isStaff && (
            <button
              type="button"
              onClick={() => {
                setPayAmount(balanceDue);
                setIsPayModalOpen(true);
                setPaidReceipt(null);
              }}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
            >
              <CreditCard className="w-4 h-4" />
              <span>Make Demo Payment</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => ExportService.exportPaymentsCSV(payments)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Safety & Compliance Notice */}
      <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
        <div>
          <span className="font-bold">Simulated Sandbox Environment:</span> This demonstration module processes safe mock transactions. No live bank card details, CVVs, or internet banking passwords are ever requested or stored.
        </div>
      </div>

      {/* Fee Status Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Total Semester Fee
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              ₹{totalApplicable.toLocaleString('en-IN')}
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              {feeStructure.semester}
            </span>
          </div>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Total Amount Settled
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              ₹{totalPaid.toLocaleString('en-IN')}
            </h3>
            <span className="text-xs font-semibold text-emerald-600">
              ✓ Verified
            </span>
          </div>
        </div>

        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Outstanding Balance
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className={`text-3xl font-extrabold ${balanceDue === 0 ? 'text-emerald-600' : 'text-purple-600'}`}>
              ₹{balanceDue.toLocaleString('en-IN')}
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              {balanceDue === 0 ? 'Fully Paid' : `Due by ${feeStructure.dueDate}`}
            </span>
          </div>
        </div>
      </div>

      {/* Itemized Fee Breakdown Table */}
      <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Itemized Semester Fee Schedule
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="pb-3 font-bold">Category</th>
                <th className="pb-3 font-bold">Description</th>
                <th className="pb-3 font-bold text-right">Fee (INR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="py-3 font-bold text-slate-800 dark:text-slate-200">Room Accommodation</td>
                <td className="py-3 text-slate-500">Boarding & hostel maintenance per semester</td>
                <td className="py-3 text-right font-semibold">₹{feeStructure.roomRent?.toLocaleString('en-IN')}</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-slate-800 dark:text-slate-200">Mess Charges</td>
                <td className="py-3 text-slate-500">Breakfast, Lunch, Evening Snacks & Dinner (4 meals/day)</td>
                <td className="py-3 text-right font-semibold">₹{feeStructure.messCharges?.toLocaleString('en-IN')}</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-slate-800 dark:text-slate-200">Maintenance & Sanitization</td>
                <td className="py-3 text-slate-500">Common area housekeeping, plumbing, water coolers</td>
                <td className="py-3 text-right font-semibold">₹{feeStructure.maintenanceFee?.toLocaleString('en-IN')}</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-slate-800 dark:text-slate-200">Wi-Fi & Utility Amenities</td>
                <td className="py-3 text-slate-500">High speed fiber broadband, power backup & backup generator</td>
                <td className="py-3 text-right font-semibold">₹{feeStructure.wifiUtilityFee?.toLocaleString('en-IN')}</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-slate-800 dark:text-slate-200">Security Deposit (Refundable)</td>
                <td className="py-3 text-slate-500">One-time caution fee adjusted upon graduation</td>
                <td className="py-3 text-right font-semibold">₹{feeStructure.securityDeposit?.toLocaleString('en-IN')}</td>
              </tr>
              <tr className="font-extrabold text-sm bg-slate-50/70 dark:bg-slate-800/50">
                <td className="py-3.5 text-slate-900 dark:text-white" colSpan={2}>
                  Total Semester Fee:
                </td>
                <td className="py-3.5 text-right text-brand-600 dark:text-brand-400">
                  ₹{feeStructure.totalAmount?.toLocaleString('en-IN')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Transactions History */}
      <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Payment History & Downloadable Receipts
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="pb-3 font-bold">Receipt #</th>
                <th className="pb-3 font-bold">Transaction Ref</th>
                <th className="pb-3 font-bold">Student</th>
                <th className="pb-3 font-bold">Date</th>
                <th className="pb-3 font-bold">Mode</th>
                <th className="pb-3 font-bold">Amount</th>
                <th className="pb-3 font-bold text-right">E-Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {studentPayments.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 font-mono font-bold text-brand-600 dark:text-brand-400">
                    {p.receiptNumber}
                  </td>
                  <td className="py-3 font-mono text-[11px] text-slate-500">
                    {p.transactionRef}
                  </td>
                  <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">
                    {p.studentName} ({p.roomNumber})
                  </td>
                  <td className="py-3 text-slate-500">
                    {new Date(p.paidAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 font-bold text-slate-700 dark:text-slate-300">
                    {p.paymentMethod}
                  </td>
                  <td className="py-3 font-extrabold text-emerald-600 dark:text-emerald-400">
                    ₹{p.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handlePrintReceipt(p)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DEMO PAYMENT MODAL */}
      {isPayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setIsPayModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {!paidReceipt ? (
              <>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
                  Simulated Demo Fee Payment
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  Select payment mode to generate an instant official e-receipt.
                </p>

                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Payment Amount (INR)
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={payAmount}
                      onChange={e => setPayAmount(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Payment Method
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['UPI', 'NetBanking', 'Card', 'Cash (Office)'] as const).map(m => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPaymentMethod(m)}
                          className={`p-2.5 text-xs font-bold rounded-xl border transition-all ${
                            paymentMethod === m
                              ? 'border-purple-600 bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 ring-2 ring-purple-500/20'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/25"
                  >
                    Confirm & Settle Payment (Simulated)
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center space-y-4 py-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Payment Successful!
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Receipt #{paidReceipt.receiptNumber} generated.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs text-left space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Amount Paid:</span>
                    <span className="font-bold text-emerald-600">₹{paidReceipt.amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Transaction ID:</span>
                    <span className="font-mono text-[10px]">{paidReceipt.transactionRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Payment Mode:</span>
                    <span>{paidReceipt.paymentMethod}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handlePrintReceipt(paidReceipt)}
                    className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md"
                  >
                    Print / Save Receipt
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPayModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
