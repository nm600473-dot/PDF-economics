import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';

export function MarketStructures() {
  // Monopoly Demand: P = a - bQ
  const [baseA, setBaseA] = useState(11);
  const [slopeB, setBaseB] = useState(1);

  // Generate schedule
  const maxQ = Math.ceil(baseA / slopeB);
  const schedule = [];
  for (let q = 0; q <= maxQ; q++) {
    const price = Math.max(0, baseA - slopeB * q);
    const tr = price * q;
    const ar = q > 0 ? tr / q : price;
    // MR = a - 2bQ
    const mr = baseA - 2 * slopeB * q;
    schedule.push({
      q,
      price,
      tr,
      ar,
      mr: q === 0 ? baseA : mr
    });
  }

  return (
    <div id="market-structures-simulator" className="space-y-8">
      {/* Simulation 1: Monopoly Revenue and Marginal Curves */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-1">1. Monopoly Revenue Curve Simulator</h3>
        <p className="text-sm text-slate-500 mb-6">
          A monopolist faces a downward-sloping market demand curve (<code className="font-mono bg-slate-50 px-1 py-0.5 rounded text-rose-500">P = a - bQ</code>). Adjust the coefficients to see how Total Revenue (TR) creates an inverse-U, and why Marginal Revenue (MR) lies below Average Revenue (AR) and slopes twice as steeply!
        </p>

        {/* Input variables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Demand Base (a)</label>
            <input
              type="number"
              value={baseA}
              onChange={(e) => setBaseA(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Demand Slope (b)</label>
            <input
              type="number"
              value={slopeB}
              onChange={(e) => setBaseB(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Schedule Table */}
          <div className="lg:col-span-5 overflow-y-auto max-h-[380px] border border-slate-100 rounded-lg text-xs">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50 sticky top-0">
                <tr>
                  <th className="px-3 py-2 text-left font-medium text-slate-500">Qty (Q)</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-500">Price (P = AR)</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-500">Total Revenue (TR)</th>
                  <th className="px-3 py-2 text-left font-medium text-slate-500">Marginal Revenue (MR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                {schedule.map((row) => (
                  <tr key={row.q} className={row.mr === 0 ? "bg-amber-50 font-bold" : ""}>
                    <td className="px-3 py-1.5 font-bold text-slate-900">{row.q}</td>
                    <td className="px-3 py-1.5">{row.price}</td>
                    <td className="px-3 py-1.5 text-emerald-600 font-bold">{row.tr}</td>
                    <td className="px-3 py-1.5">
                      <span className={row.mr < 0 ? "text-rose-500" : "text-slate-700"}>{row.mr}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Graphics View */}
          <div className="lg:col-span-7 space-y-6">
            <div className="h-44 bg-slate-50 p-3 rounded-xl">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-2">Total Revenue (Inverse U-Shape)</h4>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={schedule} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="trGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="q" stroke="#64748b" fontSize={9} />
                  <YAxis stroke="#64748b" fontSize={9} />
                  <Tooltip />
                  <Area type="monotone" dataKey="tr" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#trGrad)" name="Total Revenue (TR)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="h-44 bg-slate-50 p-3 rounded-xl">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-2">AR & MR Curves (Downward Sloping)</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={schedule} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="q" stroke="#64748b" fontSize={9} />
                  <YAxis stroke="#64748b" fontSize={9} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={24} />
                  <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} name="Average Revenue (AR = Price)" dot={false} />
                  <Line type="monotone" dataKey="mr" stroke="#ef4444" strokeWidth={2} name="Marginal Revenue (MR)" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Comparative Grid */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">2. Comparative Summary of Market Models</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
            <h4 className="font-bold text-slate-800 text-sm mb-2 text-emerald-600">Perfect Competition</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>• Thousands of firms</li>
              <li>• Homogeneous products</li>
              <li>• Price Takers (<code className="font-mono">P = AR = MR</code>)</li>
              <li>• Perfectly elastic flat demand</li>
              <li>• Complete freedom of entry/exit</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
            <h4 className="font-bold text-slate-800 text-sm mb-2 text-blue-600">Monopoly</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>• Single dominant firm</li>
              <li>• Unique product, no substitutes</li>
              <li>• Price Maker (<code className="font-mono">P &gt; MR</code>)</li>
              <li>• Downward-sloping steep demand</li>
              <li>• Extremely high entry barriers</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
            <h4 className="font-bold text-slate-800 text-sm mb-2 text-purple-600">Monopolistic Comp</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>• Many sellers</li>
              <li>• Product Differentiation</li>
              <li>• Small pricing power</li>
              <li>• Flatter elastic demand curve</li>
              <li>• Free entry and exit</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
            <h4 className="font-bold text-slate-800 text-sm mb-2 text-amber-600">Oligopoly</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>• A few dominant firms</li>
              <li>• Homogeneous or differentiated</li>
              <li>• Highly interdependent pricing</li>
              <li>• Entry barriers are difficult</li>
              <li>• Includes <strong>Duopoly</strong> (e.g. telecom)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
