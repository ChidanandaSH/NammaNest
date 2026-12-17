import { useState } from 'react';
import { formatRupees, calculateEMI } from '../../utils/formatters';
import { CalculatorIcon } from '@heroicons/react/24/outline';

export default function EMICalculator({ propertyPrice = 0 }) {
  const defaultLoan = Math.round(propertyPrice * 0.8); // 80% LTV
  const [loanAmount, setLoanAmount] = useState(defaultLoan || 5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const emi = calculateEMI(loanAmount, interestRate, tenure);
  const totalPayment = emi * tenure * 12;
  const totalInterest = totalPayment - loanAmount;

  const fmt = (n) => {
    if (isNaN(n) || !isFinite(n)) return '—';
    return formatRupees(Math.round(n));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-5">
        <CalculatorIcon className="h-5 w-5 text-brand-500" />
        <h3 className="font-bold text-gray-900 dark:text-white">EMI Calculator</h3>
      </div>

      <div className="space-y-4">
        {/* Loan Amount */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <label className="text-gray-600 dark:text-gray-400">Loan Amount</label>
            <span className="font-semibold text-gray-900 dark:text-white">{fmt(loanAmount)}</span>
          </div>
          <input
            type="range"
            min={100000}
            max={Math.max(100000000, propertyPrice * 1.5)}
            step={100000}
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-0.5">
            <span>₹1L</span>
            <span>₹10Cr</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <label className="text-gray-600 dark:text-gray-400">Interest Rate</label>
            <span className="font-semibold text-gray-900 dark:text-white">{interestRate}% p.a.</span>
          </div>
          <input
            type="range"
            min={5}
            max={20}
            step={0.25}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-0.5">
            <span>5%</span>
            <span>20%</span>
          </div>
        </div>

        {/* Tenure */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <label className="text-gray-600 dark:text-gray-400">Loan Tenure</label>
            <span className="font-semibold text-gray-900 dark:text-white">{tenure} years</span>
          </div>
          <input
            type="range"
            min={1}
            max={30}
            step={1}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-0.5">
            <span>1 yr</span>
            <span>30 yrs</span>
          </div>
        </div>

        {/* Results */}
        <div className="bg-brand-50 dark:bg-brand-900/20 rounded-xl p-4 space-y-3 mt-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">Monthly EMI</span>
            <span className="text-xl font-bold text-brand-600 dark:text-brand-400">{fmt(emi)}</span>
          </div>
          <hr className="border-brand-200 dark:border-brand-800" />
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Principal</span>
            <span className="font-medium text-gray-900 dark:text-white">{fmt(loanAmount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Total Interest</span>
            <span className="font-medium text-red-500">{fmt(totalInterest)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Total Payment</span>
            <span className="font-medium text-gray-900 dark:text-white">{fmt(totalPayment)}</span>
          </div>
        </div>

        <p className="text-xs text-gray-400 text-center">
          * Approximate figures. Actual EMI may vary by lender.
        </p>
      </div>
    </div>
  );
}