import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';

export function ProductionSimulator() {
  const [activeTab, setActiveTab] = useState<'production' | 'costs'>('production');

  // --- Production Simulator State ---
  const [prodSchedule, setProdSchedule] = useState([
    { labor: 0, tp: 0 },
    { labor: 1, tp: 5 },
    { labor: 2, tp: 11 },
    { labor: 3, tp: 19 },
    { labor: 4, tp: 30 },
    { labor: 5, tp: 40 },
    { labor: 6, tp: 48 },
    { labor: 7, tp: 54 },
    { labor: 8, tp: 57 },
    { labor: 9, tp: 59 },
    { labor: 10, tp: 60 },
    { labor: 11, tp: 60 },
    { labor: 12, tp: 58 },
    { labor: 13, tp: 55 },
    { labor: 14, tp: 51 },
    { labor: 15, tp: 45 }
  ]);

  // --- Cost Simulator State ---
  const [tfc, setTfc] = useState(100);
  const [tvcSchedule, setTvcSchedule] = useState([
    { q: 0, tvc: 0 },
    { q: 1, tvc: 30 },
    { q: 2, tvc: 56 },
    { q: 3, tvc: 75 },
    { q: 4, tvc: 85 },
    { q: 5, tvc: 90 },
    { q: 6, tvc: 100 },
    { q: 7, tvc: 130 }
  ]);

  // --- Production Calculations ---
  const computedProd = prodSchedule.map((row, idx) => {
    const ap = row.labor > 0 ? parseFloat((row.tp / row.labor).toFixed(2)) : 0;
    let mp = 0;
    if (idx > 0) {
      const prev = prodSchedule[idx - 1];
      const dl = row.labor - prev.labor;
      mp = dl > 0 ? parseFloat(((row.tp - prev.tp) / dl).toFixed(2)) : 0;
    }

    // Determine Stage of Production
    // Stage I: AP is rising (up to L where AP is max). 
    // Stage II: From where AP is max down to where MP is 0 (TP is max).
    // Stage III: Beyond where MP is negative.
    let stage = "";
    if (row.labor === 0) {
      stage = "-";
    } else if (row.labor <= 4) {
      stage = "Stage I (Increasing)";
    } else if (row.labor <= 11) {
      stage = "Stage II (Efficient)";
    } else {
      stage = "Stage III (Negative)";
    }

    return {
      ...row,
      ap,
      mp,
      stage
    };
  });

  const handleTPChange = (index: number, val: string) => {
    const updated = [...prodSchedule];
    updated[index].tp = Math.max(0, parseInt(val) || 0);
    setProdSchedule(updated);
  };

  // --- Cost Calculations ---
  const computedCosts = tvcSchedule.map((row, idx) => {
    const tc = tfc + row.tvc;
    const afc = row.q > 0 ? parseFloat((tfc / row.q).toFixed(2)) : 0;
    const avc = row.q > 0 ? parseFloat((row.tvc / row.q).toFixed(2)) : 0;
    const atc = row.q > 0 ? parseFloat((tc / row.q).toFixed(2)) : 0;
    
    let mc = 0;
    if (idx > 0) {
      const prev = tvcSchedule[idx - 1];
      const dq = row.q - prev.q;
      mc = dq > 0 ? parseFloat(((row.tvc - prev.tvc) / dq).toFixed(2)) : 0;
    }

    return {
      ...row,
      tc,
      afc,
      avc,
      atc,
      mc: idx === 0 ? 0 : mc
    };
  });

  const handleTVCChange = (index: number, val: string) => {
    const updated = [...tvcSchedule];
    updated[index].tvc = Math.max(0, parseInt(val) || 0);
    setTvcSchedule(updated);
  };

  return (
    <div id="production-cost-simulator" className="space-y-6">
      {/* Selector Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab('production')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'production' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Variable Input Production Functions
        </button>
        <button
          onClick={() => setActiveTab('costs')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'costs' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Short-Run Cost Structure (U-Curves)
        </button>
      </div>

      {activeTab === 'production' ? (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Interactive Labor Productivity & Stages of Production</h3>
            <p className="text-sm text-slate-500">
              Change the Total Product (TP) for labor forces. Dynamic metrics compute Average Product (AP), Marginal Product (MP), and identify which Stage of Production the firm is operating in. (Stage II is the rational choice!).
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Input Table */}
            <div className="xl:col-span-5 overflow-y-auto max-h-[460px] border border-slate-100 rounded-lg">
              <table className="min-w-full divide-y divide-slate-100 text-xs">
                <thead className="bg-slate-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium text-slate-500">Labor (L)</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-500">TP (Quintals)</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-500">AP (L)</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-500">MP (L)</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-500">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {computedProd.map((row, idx) => (
                    <tr key={row.labor} className={row.labor <= 4 ? "bg-emerald-50/20" : row.labor <= 11 ? "bg-amber-50/20" : "bg-rose-50/10"}>
                      <td className="px-3 py-1.5 font-mono text-slate-700 font-bold">{row.labor}</td>
                      <td className="px-3 py-1.5">
                        <input
                          type="number"
                          value={row.tp}
                          onChange={(e) => handleTPChange(idx, e.target.value)}
                          className="w-16 px-1.5 py-0.5 border border-slate-200 rounded text-xs font-semibold"
                          min="0"
                        />
                      </td>
                      <td className="px-3 py-1.5 font-mono text-slate-700">{row.ap}</td>
                      <td className="px-3 py-1.5 font-mono text-slate-700">
                        {idx === 0 ? "-" : <span className={row.mp < 0 ? "text-rose-500 font-bold" : ""}>{row.mp}</span>}
                      </td>
                      <td className="px-3 py-1.5 font-medium text-slate-600 text-[10px]">{row.stage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Dynamic Recharts Charts */}
            <div className="xl:col-span-7 space-y-6">
              <div className="h-56 bg-slate-50 p-4 rounded-xl">
                <h4 className="text-xs font-bold text-slate-600 uppercase mb-2">Total Product (TP) Output Curve</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={computedProd} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="tpGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="labor" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip />
                    <Area type="monotone" dataKey="tp" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#tpGradient)" name="Total Output" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="h-56 bg-slate-50 p-4 rounded-xl">
                <h4 className="text-xs font-bold text-slate-600 uppercase mb-2">AP & MP Productivity Curves (Labor Stages)</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={computedProd} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="labor" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip />
                    <Legend verticalAlign="top" height={24} />
                    <Line type="monotone" dataKey="ap" stroke="#f59e0b" strokeWidth={2} name="Average Product (AP)" dot={false} />
                    <Line type="monotone" dataKey="mp" stroke="#ef4444" strokeWidth={2} name="Marginal Product (MP)" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Short-Run U-Shaped Cost Curve Simulator</h3>
            <p className="text-sm text-slate-500">
              Input Total Fixed Cost (TFC) and adjust Variable Cost values per unit. Observe the classic economic U-shaped curves for Marginal Cost (MC), Average Total Cost (ATC), and Average Variable Cost (AVC) plotted below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Total Fixed Cost (TFC)</label>
              <input
                type="number"
                value={tfc}
                onChange={(e) => setTfc(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold"
              />
            </div>
            <div className="col-span-3 text-xs text-slate-500 flex items-center pl-4">
              <span>Notice that Fixed Cost is constant regardless of output, which is why AFC declines continuously. Variable Cost rises with production, shaping the overall ATC and MC curves.</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Input Table */}
            <div className="xl:col-span-5 overflow-x-auto border border-slate-100 rounded-lg">
              <table className="min-w-full divide-y divide-slate-100 text-xs">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-2 py-2 text-left font-medium text-slate-500">Qty (Q)</th>
                    <th className="px-2 py-2 text-left font-medium text-slate-500">TVC (Birr)</th>
                    <th className="px-2 py-2 text-left font-medium text-slate-500">TC</th>
                    <th className="px-2 py-2 text-left font-medium text-slate-500">AVC</th>
                    <th className="px-2 py-2 text-left font-medium text-slate-500">ATC</th>
                    <th className="px-2 py-2 text-left font-medium text-slate-500">MC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                  {computedCosts.map((row, idx) => (
                    <tr key={row.q}>
                      <td className="px-2 py-1.5 font-bold text-slate-900">{row.q}</td>
                      <td className="px-2 py-1.5">
                        <input
                          type="number"
                          value={row.tvc}
                          onChange={(e) => handleTVCChange(idx, e.target.value)}
                          className="w-16 px-1.5 py-0.5 border border-slate-200 rounded text-xs font-semibold"
                          min="0"
                        />
                      </td>
                      <td className="px-2 py-1.5">{row.tc}</td>
                      <td className="px-2 py-1.5">{row.avc}</td>
                      <td className="px-2 py-1.5">{row.atc}</td>
                      <td className="px-2 py-1.5 font-bold text-slate-900">
                        {idx === 0 ? "-" : row.mc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Costs Chart */}
            <div className="xl:col-span-7 h-80 bg-slate-50 p-4 rounded-xl">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={computedCosts} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="q" stroke="#64748b" fontSize={10} label={{ value: 'Quantity Produced (Q)', position: 'insideBottom', offset: -10 }} />
                  <YAxis stroke="#64748b" fontSize={10} domain={[0, 150]} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={36} />
                  <Line type="monotone" dataKey="avc" stroke="#f59e0b" strokeWidth={2.5} name="Average Variable (AVC)" dot={false} />
                  <Line type="monotone" dataKey="atc" stroke="#10b981" strokeWidth={2.5} name="Average Total (ATC)" dot={false} />
                  <Line type="monotone" dataKey="mc" stroke="#ef4444" strokeWidth={2.5} name="Marginal Cost (MC)" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
