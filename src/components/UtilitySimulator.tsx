import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export function UtilitySimulator() {
  // Unit 1: Table 1.1 or custom utility schedule
  const [data, setData] = useState([
    { q: 0, tu: 0 },
    { q: 1, tu: 8 },
    { q: 2, tu: 15 },
    { q: 3, tu: 20 },
    { q: 4, tu: 24 },
    { q: 5, tu: 24 },
    { q: 6, tu: 22 },
    { q: 7, tu: 19 },
    { q: 8, tu: 14 },
    { q: 9, tu: 8 },
    { q: 10, tu: 0 }
  ]);

  // Two-goods equilibrium solver state
  const [px, setPx] = useState(2);
  const [py, setPy] = useState(4);
  const [income, setIncome] = useState(22);

  const [xSchedule, setXSchedule] = useState([
    { q: 0, tu: 0, mu: 0 },
    { q: 1, tu: 6, mu: 6 },
    { q: 2, tu: 10, mu: 4 },
    { q: 3, tu: 12, mu: 2 },
    { q: 4, tu: 12, mu: 0 },
    { q: 5, tu: 11, mu: -1 },
    { q: 6, tu: 9, mu: -3 }
  ]);

  const [ySchedule, setYSchedule] = useState([
    { q: 0, tu: 0, mu: 0 },
    { q: 1, tu: 12, mu: 12 },
    { q: 2, tu: 19, mu: 7 },
    { q: 3, tu: 24, mu: 5 },
    { q: 4, tu: 28, mu: 4 },
    { q: 5, tu: 28, mu: 0 },
    { q: 6, tu: 26, mu: -2 }
  ]);

  // Compute values for standard schedule
  const computedData = data.map((item, idx) => {
    const prevTU = idx > 0 ? data[idx - 1].tu : 0;
    const prevQ = idx > 0 ? data[idx - 1].q : 0;
    const dq = item.q - prevQ;
    const mu = dq > 0 ? (item.tu - prevTU) / dq : 0;
    return {
      ...item,
      mu: idx === 0 ? 0 : mu,
    };
  });

  const handleTUChange = (index: number, val: string) => {
    const updated = [...data];
    updated[index].tu = Math.max(0, parseInt(val) || 0);
    setData(updated);
  };

  // Find Two-Goods Equilibrium
  // We want to find bundles (x, y) where:
  // x*px + y*py <= income
  // And marginal utility per birr: MUx/px == MUy/py
  // Or we just find the combinations and calculate total utilities
  const findEquilibrium = () => {
    let bestX = 0;
    let bestY = 0;
    let maxTU = 0;
    let actualExp = 0;
    let conditionAchieved = false;

    // Search all valid pairs
    for (let x = 0; x < xSchedule.length; x++) {
      for (let y = 0; y < ySchedule.length; y++) {
        const cost = x * px + y * py;
        if (cost === income) {
          // Check utility per birr (only for purchased units > 0)
          const mux = x > 0 ? xSchedule[x].mu : 0;
          const muy = y > 0 ? ySchedule[y].mu : 0;
          const ratioX = mux / px;
          const ratioY = muy / py;
          
          const totalTU = xSchedule[x].tu + ySchedule[y].tu;
          if (totalTU > maxTU) {
            maxTU = totalTU;
            bestX = x;
            bestY = y;
            actualExp = cost;
            // Condition is MUx/px = MUy/py (approx)
            if (x > 0 && y > 0 && Math.abs(ratioX - ratioY) < 0.01) {
              conditionAchieved = true;
            }
          }
        }
      }
    }

    return { bestX, bestY, maxTU, actualExp, conditionAchieved };
  };

  const eq = findEquilibrium();

  return (
    <div id="utility-simulator-root" className="space-y-8">
      {/* Simulation 1: Total & Marginal Utility */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">1. Utility Curve & Law of Diminishing Marginal Utility (LDMU)</h3>
        <p className="text-sm text-slate-500 mb-6">
          Adjust the Total Utility (TU) values in the table to observe how the Marginal Utility (MU) curve responds automatically. Notice how MU falls as consumption increases!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Table Input */}
          <div className="lg:col-span-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase">Quantity (Q)</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase">Total Utility (TU)</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase">Marginal Utility (MU)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {computedData.map((item, idx) => (
                  <tr key={item.q}>
                    <td className="px-3 py-2 font-mono text-slate-700">{item.q}</td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={item.tu}
                        onChange={(e) => handleTUChange(idx, e.target.value)}
                        className="w-20 px-2 py-1 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        min="0"
                      />
                    </td>
                    <td className="px-3 py-2 font-mono text-slate-700">
                      {idx === 0 ? "-" : <span className={item.mu < 0 ? "text-rose-500 font-semibold" : "text-slate-700"}>{item.mu}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Chart View */}
          <div className="lg:col-span-8 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={computedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="q" stroke="#64748b" fontSize={12} label={{ value: 'Quantity Consumed', position: 'insideBottom', offset: -5 }} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend verticalAlign="top" height={36}/>
                <Line type="monotone" dataKey="tu" stroke="#10b981" strokeWidth={2.5} name="Total Utility (TU)" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="mu" stroke="#f59e0b" strokeWidth={2.5} name="Marginal Utility (MU)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Simulation 2: Two-Good Consumer Equilibrium */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">2. Multi-Good Consumer Equilibrium Solver (Bread vs. Injera)</h3>
        <p className="text-sm text-slate-500 mb-6">
          Find the combination of bread (X) and injera (Y) that maximizes utility given their prices and a set budget, satisfying the equimarginal rule: <code className="font-mono bg-slate-50 px-1 py-0.5 rounded text-emerald-600 font-bold">MUx / Px = MUy / Py</code>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-50 p-4 rounded-lg">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Price of Bread (Px) (Birr)</label>
            <input
              type="number"
              value={px}
              onChange={(e) => setPx(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-sm text-slate-800 font-medium"
            />
          </div>
          <div className="bg-slate-50 p-4 rounded-lg">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Price of Injera (Py) (Birr)</label>
            <input
              type="number"
              value={py}
              onChange={(e) => setPy(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-sm text-slate-800 font-medium"
            />
          </div>
          <div className="bg-slate-50 p-4 rounded-lg">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Total Income (Budget) (Birr)</label>
            <input
              type="number"
              value={income}
              onChange={(e) => setIncome(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-sm text-slate-800 font-medium"
            />
          </div>
        </div>

        {/* Solver Output */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full mb-2">Optimal Choice Result</span>
              <h4 className="text-xl font-bold text-slate-800">
                Buy <span className="text-emerald-600 font-extrabold">{eq.bestX} Units of Bread</span> and <span className="text-emerald-600 font-extrabold">{eq.bestY} Units of Injera</span>
              </h4>
              <p className="text-sm text-slate-600 mt-1">
                Provides a maximum combined Total Utility of <span className="font-semibold text-slate-800">{eq.maxTU} utils</span>.
              </p>
            </div>
            <div className="bg-white border border-slate-100 p-4 rounded-lg text-sm text-slate-700 font-mono shadow-sm">
              <div className="flex justify-between gap-4">
                <span>Budget Equation Check:</span>
                <span className="font-bold text-slate-900">
                  {px}({eq.bestX}) + {py}({eq.bestY}) = {eq.actualExp} / {income} Birr
                </span>
              </div>
              <div className="flex justify-between gap-4 mt-2">
                <span>Rule check: (MUx/Px = MUy/Py):</span>
                <span className="font-bold text-slate-900">
                  {eq.bestX > 0 ? (xSchedule[eq.bestX].mu / px).toFixed(2) : 0} = {eq.bestY > 0 ? (ySchedule[eq.bestY].mu / py).toFixed(2) : 0}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
          <div>
            <h5 className="font-semibold text-slate-700 uppercase mb-3">Bread (X) Utility Schedule</h5>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-2">Qx</th>
                  <th className="p-2">TUx</th>
                  <th className="p-2">MUx</th>
                  <th className="p-2">MUx / Px</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {xSchedule.map((row) => (
                  <tr key={row.q} className={eq.bestX === row.q ? "bg-emerald-50 font-bold" : ""}>
                    <td className="p-2 font-mono">{row.q}</td>
                    <td className="p-2">{row.tu}</td>
                    <td className="p-2">{row.mu}</td>
                    <td className="p-2 font-mono">{(row.mu / px).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h5 className="font-semibold text-slate-700 uppercase mb-3">Injera (Y) Utility Schedule</h5>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-2">Qy</th>
                  <th className="p-2">TUy</th>
                  <th className="p-2">MUy</th>
                  <th className="p-2">MUy / Py</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ySchedule.map((row) => (
                  <tr key={row.q} className={eq.bestY === row.q ? "bg-emerald-50 font-bold" : ""}>
                    <td className="p-2 font-mono">{row.q}</td>
                    <td className="p-2">{row.tu}</td>
                    <td className="p-2">{row.mu}</td>
                    <td className="p-2 font-mono">{(row.mu / py).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
