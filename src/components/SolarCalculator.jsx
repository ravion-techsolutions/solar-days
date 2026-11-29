import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Gauge,
  Home,
  Info,
  Leaf,
  MessageCircle,
  Sun,
  Wallet,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { calculateSolarSavings, formatINR, formatNumber } from '../utils/solarCalculator';

const billingOptions = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'bimonthly', label: 'Bi-monthly (2 months)' },
];

const systemOptions = [
  { value: 'residential', label: 'Residential', icon: Home },
  { value: 'commercial', label: 'Commercial', icon: Building2 },
];

const phaseOptions = [
  { value: 'auto', label: 'Auto / Unknown' },
  { value: 'single', label: 'Single phase (1φ)' },
  { value: 'three', label: 'Three phase (3φ)' },
];

function OptionGroup({ legend, hint, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const Icon = option.icon;
          const active = value === option.value;
          return (
            <label
              key={option.value}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all focus-within:ring-2 focus-within:ring-orange focus-within:ring-offset-2 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                active
                  ? 'border-royal bg-royal/5 text-navy shadow-sm'
                  : 'border-slate-200 bg-white text-muted hover:border-royal/40 hover:text-navy'
              }`}
            >
              <input
                className="sr-only"
                type="radio"
                name={name}
                value={option.value}
                checked={active}
                onChange={() => onChange(option.value)}
              />
              {Icon ? <Icon className="h-3.5 w-3.5 text-orange sm:h-4 sm:w-4" aria-hidden="true" /> : null}
              {option.label}
            </label>
          );
        })}
      </div>
      {hint ? <p className="mt-2 text-xs leading-5 text-muted">{hint}</p> : null}
    </fieldset>
  );
}

function ErrorText({ children }) {
  if (!children) return null;
  return (
    <p className="field-error" role="alert">
      <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

function ResultStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
      <span className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-wider text-slate-300">
        <Icon className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
        {label}
      </span>
      <p className="mt-2 break-words text-base font-extrabold text-white sm:text-lg lg:text-base xl:text-lg">{value}</p>
    </div>
  );
}

export default function SolarCalculator() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [billAmount, setBillAmount] = useState('25000');
  const [systemType, setSystemType] = useState('residential');
  const [phase, setPhase] = useState('auto');
  const [connectedLoadKw, setConnectedLoadKw] = useState('');
  const [actualUnits, setActualUnits] = useState('');
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const clearResult = () => {
    setResult(null);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const bill = Number(billAmount);
    const load = Number(connectedLoadKw);
    const units = Number(actualUnits);

    if (!billAmount || !Number.isFinite(bill) || bill < 1000 || bill > 100000) {
      nextErrors.billAmount = 'Enter a bill amount between ₹1,000 and ₹1,00,000.';
    }
    if (connectedLoadKw && (!Number.isFinite(load) || load < 0.5 || load > 1000)) {
      nextErrors.connectedLoadKw = 'Enter a load between 0.5 kW and 1,000 kW.';
    }
    if (actualUnits && (!Number.isFinite(units) || units < 1 || units > 100000)) {
      nextErrors.actualUnits = 'Enter consumption between 1 kWh and 1,00,000 kWh.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setResult(null);
      return;
    }

    setErrors({});
    setResult(
      calculateSolarSavings({
        billAmount: bill,
        billingPeriod,
        systemType,
        phase,
        connectedLoadKw: connectedLoadKw ? load : 0,
        actualUnits: actualUnits ? units : 0,
      }),
    );
  };

  const shareMessage = result
    ? [
        'Hello Solar Days, I would like to check this solar estimate for my property:',
        '',
        `Billing period: ${billingPeriod === 'bimonthly' ? 'Bi-monthly' : 'Monthly'}`,
        `Electricity bill: ${formatINR(Number(billAmount))}`,
        `System type: ${systemType === 'commercial' ? 'Commercial' : 'Residential'}`,
        `Estimated system size: ${result.recommendedSystemKwp} kW`,
        `Estimated annual generation: ${formatNumber(result.annualGenerationKwh)} kWh`,
        `Estimated annual savings: ${formatINR(result.annualSavings)}`,
        '',
        'Please arrange a free site survey and share a detailed quote.',
      ].join('\n')
    : undefined;

  return (
    <section id="solar-calculator" className="section bg-white">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">Solar savings calculator</span>
          <h2 className="section-title mt-4">Estimate your solar savings in minutes</h2>
          <p className="section-copy mx-auto">
            Enter the bill amount from your KSEB statement. We will estimate the system size, yearly generation and the
            savings your property could see with rooftop solar.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-lift sm:p-8 lg:col-span-7 lg:h-full"
          >
            <div className="rounded-2xl border border-royal/10 bg-mist p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label htmlFor="bill-amount" className="field-label mb-0">
                  Electricity bill amount (₹)
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm focus-within:border-orange focus-within:ring-2 focus-within:ring-orange/20">
                  <span className="text-sm font-bold text-muted" aria-hidden="true">
                    ₹
                  </span>
                  <input
                    id="bill-amount"
                    type="number"
                    min="1000"
                    max="100000"
                    step="1000"
                    inputMode="numeric"
                    value={billAmount}
                    onChange={(event) => {
                      setBillAmount(event.target.value);
                      clearResult();
                    }}
                    className="w-20 border-0 bg-transparent text-right text-sm font-bold text-navy outline-none sm:w-24"
                    aria-describedby={errors.billAmount ? 'bill-error' : undefined}
                  />
                </div>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={Math.min(100000, Math.max(1000, Number(billAmount) || 1000))}
                onChange={(event) => {
                  setBillAmount(event.target.value);
                  clearResult();
                }}
                aria-label="Electricity bill amount slider"
                className="mt-5 w-full cursor-pointer accent-royal"
              />
              <div className="mt-1 flex justify-between text-[0.65rem] font-semibold text-muted sm:text-[0.7rem]">
                <span>₹1,000</span>
                <span>₹1,00,000</span>
              </div>
              <ErrorText>{errors.billAmount}</ErrorText>
            </div>

            <div className="mt-7 space-y-6">
              <OptionGroup
                legend="Billing period"
                hint="Select the period printed on your bill. KSEB domestic bills are usually bi-monthly."
                name="billing-period"
                options={billingOptions}
                value={billingPeriod}
                onChange={(value) => {
                  setBillingPeriod(value);
                  clearResult();
                }}
              />
              <OptionGroup
                legend="System type"
                name="system-type"
                options={systemOptions}
                value={systemType}
                onChange={(value) => {
                  setSystemType(value);
                  clearResult();
                }}
              />
              <OptionGroup
                legend="Phase"
                name="phase"
                options={phaseOptions}
                value={phase}
                onChange={(value) => {
                  setPhase(value);
                  clearResult();
                }}
              />
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="connected-load" className="field-label">
                  Sanctioned load (kW) <span className="font-normal text-muted">· optional</span>
                </label>
                <div className="relative">
                  <Gauge className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted sm:left-4" aria-hidden="true" />
                  <input
                    id="connected-load"
                    type="number"
                    min="0.5"
                    max="1000"
                    step="0.1"
                    inputMode="decimal"
                    placeholder="e.g. 5"
                    value={connectedLoadKw}
                    onChange={(event) => {
                      setConnectedLoadKw(event.target.value);
                      clearResult();
                    }}
                    className="field-input pl-10 sm:pl-11"
                  />
                </div>
                <p className="mt-1.5 text-xs leading-5 text-muted">Printed on your electricity bill.</p>
                <ErrorText>{errors.connectedLoadKw}</ErrorText>
              </div>
              <div>
                <label htmlFor="actual-units" className="field-label">
                  Actual consumption (kWh) <span className="font-normal text-muted">· optional</span>
                </label>
                <div className="relative">
                  <Zap className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted sm:left-4" aria-hidden="true" />
                  <input
                    id="actual-units"
                    type="number"
                    min="1"
                    max="100000"
                    step="1"
                    inputMode="numeric"
                    placeholder="e.g. 600"
                    value={actualUnits}
                    onChange={(event) => {
                      setActualUnits(event.target.value);
                      clearResult();
                    }}
                    className="field-input pl-10 sm:pl-11"
                  />
                </div>
                <p className="mt-1.5 text-xs leading-5 text-muted">For the same billing period as the bill.</p>
                <ErrorText>{errors.actualUnits}</ErrorText>
              </div>
            </div>

            <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
              Calculate Savings
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-3 text-xs text-muted">No sign-up needed. The estimate is shown instantly on this page.</p>
          </form>

          <div
            className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-navy p-6 text-white shadow-elevated sm:p-9 lg:col-span-5"
            aria-live="polite"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-royal/30 blur-3xl" aria-hidden="true" />

            <div className="relative flex flex-1 flex-col">
              <span className="inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest text-orange sm:text-xs">
                <span className="h-px w-6 bg-orange" aria-hidden="true" />
                Estimated savings
              </span>
              <p className="mt-6 text-4xl font-black leading-none tracking-tight sm:text-5xl lg:text-6xl">
                {result ? formatINR(result.annualSavings) : '₹ —'}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {result ? `${formatINR(result.monthlySavings)} per month, every year` : 'per year'}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <ResultStat
                  icon={Zap}
                  label="Recommended system"
                  value={result ? `${result.recommendedSystemKwp} kW` : '— kW'}
                />
                <ResultStat
                  icon={Sun}
                  label="Est. generation"
                  value={result ? `${formatNumber(result.annualGenerationKwh)} kWh/yr` : '— kWh/yr'}
                />
                <ResultStat
                  icon={Wallet}
                  label="Bill before solar"
                  value={result ? `${formatINR(result.baselineAnnualBill)}/yr` : '—'}
                />
                <ResultStat
                  icon={Leaf}
                  label="Bill after solar"
                  value={result ? `${formatINR(result.postSolarAnnualBill)}/yr` : '—'}
                />
              </div>

              {result ? (
                <>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-[0.7rem] font-semibold text-slate-200 sm:gap-x-5 sm:text-xs">
                    <span>Solar offset: {result.offsetPercent}%</span>
                    <span>CO₂ avoided: {result.annualCo2Tonnes.toFixed(1)} tonnes/yr</span>
                    {result.usedActualUnits ? <span>Based on actual units</span> : <span>Based on bill estimate</span>}
                  </div>
                  {result.capacityCapped ? (
                    <p className="mt-3 flex gap-2 text-xs leading-5 text-slate-300">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" aria-hidden="true" />
                      System size has been capped to suit the selected phase, customer type or sanctioned load.
                    </p>
                  ) : null}
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={buildWhatsAppUrl(shareMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Share estimate on WhatsApp
                    </a>
                    <Link to="/contact" className="btn-outline-light w-full">
                      Request a site survey
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </>
              ) : (
                <p className="mt-7 flex gap-2 text-sm leading-7 text-slate-300">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  Add your bill details and select Calculate Savings to see an indicative result.
                </p>
              )}

              <p className="mt-auto border-t border-white/15 pt-5 text-[0.7rem] leading-5 text-slate-400 sm:pt-6">
                Indicative estimate only. Actual savings depend on roof conditions, shading, consumption pattern, tariff
                revisions and net-metering rules. A site survey is required before a quote.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 flex items-start gap-2 text-xs leading-6 text-muted">
          <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" aria-hidden="true" />
          Tariff assumptions follow KSERC retail tariff schedules effective 01 April 2025 to 31 March 2027. Duty, fuel
          adjustment and fixed charges are approximated; your KSEB bill remains the authoritative figure.
        </p>
      </div>
    </section>
  );
}
