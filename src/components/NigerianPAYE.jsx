import React, { useState } from "react";
 
export default function NigerianPAYE() {
  const [income, setIncome] = useState("");
  const [result, setResult] = useState(null);

  //simple naija PAYE calculation
  const calculatePAYE = (income) => {
    const grossIncome = Number(income);
    const taxFreeAllowance = 200000 + grossIncome * 0.2;

    //taxable income
    let taxableIncome = grossIncome - taxFreeAllowance;
    if (taxableIncome <= 0) taxableIncome = 0;

    const brackets = [
      { cap: 300000, rate: 0.07 },
      { cap: 300000, rate: 0.11 },
      { cap: 500000, rate: 0.15 },
      { cap: 500000, rate: 0.19 },
      { cap: 1600000, rate: 0.21 },
      { cap: Infinity, rate: 0.24 },
    ];

    let remaining = taxableIncome;
    let totalTax = 0;

    for (let b of brackets) {
      if (remaining <= 0) break;

      const taxablePortion = Math.min(remaining, b.cap);
      totalTax += taxablePortion * b.rate;
      remaining -= taxablePortion;
    }

    const netIncome = grossIncome - totalTax;
    return { taxableIncome, totalTax, netIncome };
  };

  const handleCalculate = () => {
    if (!income || income <= 0) {
      setResult(null);
      return;
    }

    const res = calculatePAYE(income);
    setResult(res);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 flex items-start md:items-center">
      <div className="mx-auto mt-10 max-w-3xl rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-center text-2xl font-semibold text-green-900">Nigerian PAYE Tax Calculator</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Income (₦):
            <input
              type="number"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
            />
            </label>

            <button onClick={handleCalculate} className="mt-6 w-full rounded-lg bg-green-600 text-white hover:bg-green-700 transition">Calculate PAYE</button>
          </div>
            {result && (
              <div className="mt-6 rounded-lg bg-green-50 border-l-4 border-green-600 p-4">
                <p className="text-sm text-gray-600">Taxable Income:<span className="font-semibold text-gray-900"> ₦ {result.taxableIncome.toLocaleString()}</span></p>
                <p className="text-sm text-gray-600">Total Tax:<span className="font-semibold text-red-600"> ₦ {result.totalTax.toLocaleString()}</span></p>
                <p className="text-sm text-gray-600">Net Income:<span className="font-semibold text-green-700"> ₦ {result.netIncome.toLocaleString()}</span></p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}