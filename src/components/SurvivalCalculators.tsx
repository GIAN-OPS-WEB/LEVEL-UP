import { useMemo, useState } from 'react';
import { Car, Calculator, Landmark, Wallet } from 'lucide-react';
import { Language } from '../hooks/useLanguage';

interface SurvivalCalculatorsProps {
  language: Language;
}

type CalcMode = 'runway' | 'emi' | 'roadtrip';

function formatINR(value: number): string {
  if (!Number.isFinite(value)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function SurvivalCalculators({ language }: SurvivalCalculatorsProps) {
  const isHi = language === 'hi';
  const [mode, setMode] = useState<CalcMode>('runway');

  // 1. Emergency Fund Runway
  const [monthlyExpenses, setMonthlyExpenses] = useState(35000);
  const [monthlyEmi, setMonthlyEmi] = useState(8000);
  const [liquidSavings, setLiquidSavings] = useState(180000);

  const runwayMetrics = useMemo(() => {
    const monthlyBurn = Math.max(1, monthlyExpenses + monthlyEmi);
    const months = liquidSavings / monthlyBurn;
    const sixMonthTarget = monthlyBurn * 6;
    const gap = Math.max(0, sixMonthTarget - liquidSavings);
    return { monthlyBurn, months, sixMonthTarget, gap };
  }, [liquidSavings, monthlyEmi, monthlyExpenses]);

  // 2. Loan / EMI Prepayment Checker
  const [principal, setPrincipal] = useState(1000000);
  const [annualRate, setAnnualRate] = useState(9.2);
  const [tenureYears, setTenureYears] = useState(10);
  const [extraMonthly, setExtraMonthly] = useState(5000);

  const emiMetrics = useMemo(() => {
    const P = Math.max(1000, principal);
    const r = Math.max(0.01, annualRate) / 12 / 100;
    const n = Math.max(1, Math.round(tenureYears * 12));
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const standardTotalPaid = emi * n;
    const standardInterest = standardTotalPaid - P;

    // Simulate prepayment payoff month by month
    let balance = P;
    let prepayMonths = 0;
    let prepayInterest = 0;
    const monthlyPay = emi + Math.max(0, extraMonthly);
    while (balance > 0.5 && prepayMonths < n + 120) {
      const interestForMonth = balance * r;
      prepayInterest += interestForMonth;
      const principalPaid = monthlyPay - interestForMonth;
      if (principalPaid <= 0) {
        prepayMonths = n;
        prepayInterest = standardInterest;
        break;
      }
      balance = Math.max(0, balance - principalPaid);
      prepayMonths += 1;
    }

    const monthsSaved = Math.max(0, n - prepayMonths);
    const interestSaved = Math.max(0, standardInterest - prepayInterest);

    return {
      emi,
      standardInterest,
      prepayMonths,
      monthsSaved,
      interestSaved,
    };
  }, [annualRate, extraMonthly, principal, tenureYears]);

  // 3. Road-Trip & Fuel Buffer Estimator
  const [tripKm, setTripKm] = useState(320);
  const [mileageKmpl, setMileageKmpl] = useState(16);
  const [tankLiters, setTankLiters] = useState(40);
  const [reservePct, setReservePct] = useState(20);
  const [fuelPrice, setFuelPrice] = useState(101);

  const tripMetrics = useMemo(() => {
    const effMileage = Math.max(1, mileageKmpl);
    const usableFraction = Math.max(0.1, (100 - reservePct) / 100);
    const fullRange = tankLiters * effMileage;
    const safeLegRange = fullRange * usableFraction;
    const fuelNeeded = tripKm / effMileage;
    const estCost = fuelNeeded * fuelPrice;
    const stopsNeeded = Math.max(0, Math.ceil(tripKm / Math.max(1, safeLegRange)) - 1);

    return { fullRange, safeLegRange, fuelNeeded, estCost, stopsNeeded };
  }, [fuelPrice, mileageKmpl, reservePct, tankLiters, tripKm]);

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label={isHi ? 'कैलकुलेटर चुनें' : 'Select survival calculator'}
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'runway'}
          onClick={() => setMode('runway')}
          className={`min-h-[40px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
            mode === 'runway'
              ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
              : 'bg-white dark:bg-[#1C1917] text-stone-700 dark:text-stone-300 border-[#E5DFD3] dark:border-stone-800 hover:border-stone-400'
          }`}
        >
          <Wallet className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'इमरजेंसी फंड रनवे' : 'Emergency Fund Runway'}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'emi'}
          onClick={() => setMode('emi')}
          className={`min-h-[40px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
            mode === 'emi'
              ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
              : 'bg-white dark:bg-[#1C1917] text-stone-700 dark:text-stone-300 border-[#E5DFD3] dark:border-stone-800 hover:border-stone-400'
          }`}
        >
          <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'लोन / EMI प्रीपेमेंट' : 'Loan / EMI Prepayment'}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'roadtrip'}
          onClick={() => setMode('roadtrip')}
          className={`min-h-[40px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
            mode === 'roadtrip'
              ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
              : 'bg-white dark:bg-[#1C1917] text-stone-700 dark:text-stone-300 border-[#E5DFD3] dark:border-stone-800 hover:border-stone-400'
          }`}
        >
          <Car className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'सड़क यात्रा व ईंधन बफर' : 'Road-Trip Fuel Buffer'}</span>
        </button>
      </div>

      {mode === 'runway' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-stone-950 dark:text-stone-50 inline-flex items-center gap-2">
              <Calculator className="w-4 h-4 text-blue-800 dark:text-blue-400" aria-hidden="true" />
              <span>{isHi ? 'मासिक खर्च व बचत दर्ज करें' : 'Essential Monthly Burn & Savings'}</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'मासिक आवश्यक खर्च (राशन, किराया, बिल) ₹' : 'Monthly Essentials (Rent, Food, Utilities) ₹'}
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={monthlyExpenses}
                  onChange={(e) => setMonthlyExpenses(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'न्यूनतम मासिक EMI / कर्ज़ किस्त (₹)' : 'Fixed Monthly EMIs / Debt Obligations (₹)'}
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={monthlyEmi}
                  onChange={(e) => setMonthlyEmi(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'तुरंत निकासी योग्य बचत (लिक्विड फंड) ₹' : 'Liquid Emergency Savings (Bank / Sweep FD) ₹'}
                </label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={liquidSavings}
                  onChange={(e) => setLiquidSavings(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
            </div>
          </section>

          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                {isHi ? 'आपका इमरजेंसी फंड कितने महीने चलेगा' : 'Your Survival Runway'}
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums text-blue-800 dark:text-blue-400">
                {runwayMetrics.months.toFixed(1)}{' '}
                <span className="text-lg font-semibold text-stone-600 dark:text-stone-300">
                  {isHi ? 'महीने' : 'months'}
                </span>
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EFEAE0] dark:border-stone-800">
              <div>
                <dt className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {isHi ? 'कुल मासिक न्यूनतम खर्च' : 'Total Monthly Burn'}
                </dt>
                <dd className="mt-0.5 text-lg font-bold tabular-nums text-stone-950 dark:text-stone-50">
                  {formatINR(runwayMetrics.monthlyBurn)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {isHi ? '6-महीने का सुरक्षित लक्ष्य' : '6-Month Safety Target'}
                </dt>
                <dd className="mt-0.5 text-lg font-bold tabular-nums text-stone-950 dark:text-stone-50">
                  {formatINR(runwayMetrics.sixMonthTarget)}
                </dd>
              </div>
            </dl>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 pt-2 border-t border-[#EFEAE0] dark:border-stone-800">
              {runwayMetrics.gap === 0
                ? isHi
                  ? 'बढ़िया! आपके पास 6 महीने से अधिक का इमरजेंसी बैकअप सुरक्षित है।'
                  : 'Solid cushion — you have reached a full 6-month liquid emergency reserve.'
                : isHi
                  ? `6 महीने के लक्ष्य तक पहुँचने के लिए ${formatINR(runwayMetrics.gap)} और जोड़ने की आवश्यकता है।`
                  : `Add ${formatINR(runwayMetrics.gap)} more to reach a 6-month buffer.`}
            </p>
          </section>
        </div>
      )}

      {mode === 'emi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
              {isHi ? 'लोन और अतिरिक्त प्रीपेमेंट विवरण' : 'Loan Terms & Extra Monthly Prepayment'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'लोन राशि (₹)' : 'Loan Principal (₹)'}
                </label>
                <input
                  type="number"
                  min={1000}
                  step={25000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'वार्षिक ब्याज दर (%)' : 'Interest Rate (% p.a.)'}
                </label>
                <input
                  type="number"
                  min={0.5}
                  max={40}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'अवधि (वर्ष)' : 'Tenure (Years)'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={35}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value) || 1)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'अतिरिक्त मासिक भुगतान (₹)' : 'Extra Prepayment / Month (₹)'}
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={extraMonthly}
                  onChange={(e) => setExtraMonthly(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
            </div>
          </section>

          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'मानक मासिक EMI' : 'Standard Monthly EMI'}
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-stone-950 dark:text-stone-50">
                  {formatINR(emiMetrics.emi)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {isHi ? 'ब्याज की कुल बचत' : 'Interest Saved'}
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {formatINR(emiMetrics.interestSaved)}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EFEAE0] dark:border-stone-800">
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  {isHi ? 'सामान्य कुल ब्याज' : 'Standard Total Interest'}
                </dt>
                <dd className="mt-0.5 text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {formatINR(emiMetrics.standardInterest)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  {isHi ? 'समय की बचत' : 'Time Cut Off Loan'}
                </dt>
                <dd className="mt-0.5 text-base font-bold tabular-nums text-blue-800 dark:text-blue-400">
                  {emiMetrics.monthsSaved} {isHi ? 'महीने पहले मुक्त' : 'months earlier'}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      )}

      {mode === 'roadtrip' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
              {isHi ? 'यात्रा दूरी व वाहन माइलेज' : 'Highway Distance & Tank Safety Buffer'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'कुल दूरी (किमी)' : 'Trip Distance (km)'}
                </label>
                <input
                  type="number"
                  min={1}
                  value={tripKm}
                  onChange={(e) => setTripKm(Number(e.target.value) || 0)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'वाहन माइलेज (किमी/लीटर)' : 'Vehicle Mileage (km/L)'}
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={mileageKmpl}
                  onChange={(e) => setMileageKmpl(Number(e.target.value) || 1)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'टैंक क्षमता (लीटर)' : 'Fuel Tank Size (Liters)'}
                </label>
                <input
                  type="number"
                  min={5}
                  value={tankLiters}
                  onChange={(e) => setTankLiters(Number(e.target.value) || 5)}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? 'सुरक्षित रिज़र्व बफर (%) व ईंधन दर (₹)' : 'Reserve Buffer (%) & Fuel ₹/L'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={10}
                    max={50}
                    value={reservePct}
                    onChange={(e) => setReservePct(Number(e.target.value) || 20)}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                  />
                  <input
                    type="number"
                    min={50}
                    value={fuelPrice}
                    onChange={(e) => setFuelPrice(Number(e.target.value) || 100)}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'सुरक्षित रिफिल अंतराल' : 'Safe Refill Interval'}
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-blue-800 dark:text-blue-400">
                  {Math.round(tripMetrics.safeLegRange)} km
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'अनुमानित ईंधन खर्च' : 'Estimated Fuel Cost'}
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-stone-950 dark:text-stone-50">
                  {formatINR(tripMetrics.estCost)}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EFEAE0] dark:border-stone-800">
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  {isHi ? 'आवश्यक कुल ईंधन' : 'Fuel Required'}
                </dt>
                <dd className="mt-0.5 text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {tripMetrics.fuelNeeded.toFixed(1)} L
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  {isHi ? 'सुझाए गए फ्यूल स्टॉप' : 'Recommended Fuel Stops'}
                </dt>
                <dd className="mt-0.5 text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {tripMetrics.stopsNeeded === 0
                    ? isHi
                      ? '1 फुल टैंक पर्याप्त'
                      : '0 stops (1 tank)'
                    : `${tripMetrics.stopsNeeded} ${isHi ? 'स्टॉप' : 'stop(s)'}`}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      )}
    </div>
  );
}
