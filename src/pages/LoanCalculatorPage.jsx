import { useMemo, useState } from 'react';
import MarketingLayout from '../layouts/MarketingLayout';

function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) {
    return principal / months;
  }
  const factor = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function LoanCalculatorPage() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(14);
  const [months, setMonths] = useState(24);

  const results = useMemo(() => {
    const emi = calculateEMI(amount, rate, months);
    const total = emi * months;
    const interest = total - amount;
    return { emi, total, interest };
  }, [amount, rate, months]);

  return (
    <MarketingLayout>
      <section className="mx-auto w-full max-w-[1280px] px-5 py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h1 className="text-4xl font-bold text-slate-900">Loan Calculator</h1>
            <p className="mt-3 text-slate-600">Adjust loan amount, interest rate, and tenure to estimate your EMI.</p>

            <label className="mt-8 block text-sm font-semibold text-slate-700">Loan Amount (INR)</label>
            <input
              type="range"
              min="50000"
              max="5000000"
              step="10000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <p className="mt-1 text-lg font-semibold text-[#f26d21]">{amount.toLocaleString('en-IN')}</p>

            <label className="mt-6 block text-sm font-semibold text-slate-700">Interest Rate (% p.a.)</label>
            <input
              type="range"
              min="8"
              max="30"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <p className="mt-1 text-lg font-semibold text-[#f26d21]">{rate.toFixed(1)}%</p>

            <label className="mt-6 block text-sm font-semibold text-slate-700">Tenure (Months)</label>
            <input
              type="range"
              min="6"
              max="60"
              step="1"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <p className="mt-1 text-lg font-semibold text-[#f26d21]">{months} months</p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Estimated Repayment</h2>
            <div className="mt-6 space-y-5">
              <div className="rounded-xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">Monthly EMI</p>
                <p className="mt-2 text-3xl font-bold text-[#f26d21]">INR {results.emi.toFixed(0).toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">Total Interest</p>
                <p className="mt-2 text-2xl font-semibold text-slate-800">INR {results.interest.toFixed(0).toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">Total Payment</p>
                <p className="mt-2 text-2xl font-semibold text-slate-800">INR {results.total.toFixed(0).toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
