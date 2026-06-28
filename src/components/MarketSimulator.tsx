import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ReferenceDot, Label } from 'recharts';

export function MarketSimulator() {
  // Demand: Qd = a - bP
  const [demA, setDemA] = useState(80);
  const [demB, setDemB] = useState(3);

  // Supply: Qs = c + dP
  const [supC, setSupC] = useState(-40);
  const [supD, setSupD] = useState(9);

  // Price slider
  const [currentPrice, setCurrentPrice] = useState(15);

  // Points for elasticity calculation
  const [p1, setP1] = useState(10);
  const [p2, setP2] = useState(15);

  // Calculate Equilibrium
  // a - bP = c + dP => a - c = (b + d)P => P* = (a - c)/(b + d)
  const denom = demB + supD;
  const eqPrice = denom > 0 ? (demA - supC) / denom : 0;
  const eqQty = demA - demB * eqPrice;

  // Calculate values at current price
  const qdCurrent = Math.max(0, demA - demB * currentPrice);
  const qsCurrent = Math.max(0, supC + supD * currentPrice);
  const marketPosition = qdCurrent > qsCurrent ? "Shortage (Excess Demand)" : qdCurrent < qsCurrent ? "Surplus (Excess Supply)" : "Equilibrium";
  const excessAmount = Math.abs(qdCurrent - qsCurrent);

  // Generate chart data over price range [1, 20]
  const chartData = [];
  for (let p = 0; p <= 20; p += 1) {
    const qd = Math.max(0, demA - demB * p);
    const qs = Math.max(0, supC + supD * p);
    chartData.push({
      price: p,
      demand: qd,
      supply: qs,
    });
  }

  // Point & Arc Elasticity calculations between P1 and P2
  const q1 = Math.max(0, demA - demB * p1);
  const q2 = Math.max(0, demA - demB * p2);

  // Point Elasticity at P1
  // Ed = | (dQ/dP) * (P1/Q1) | = | -b * (P1/Q1) |
  const pointElasticity = q1 > 0 ? Math.abs(-demB * (p1 / q1)) : 0;

  // Arc Elasticity
  // Ed = | (Q2 - Q1)/(P2 - P1) * (P1 + P2)/(Q1 + Q2) |
  const dq = q2 - q1;
  const dp = p2 - p1;
  const arcElasticity = dp !== 0 && (q1 + q2) > 0 ? Math.abs((dq / dp) * ((p1 + p2) / (q1 + q2))) : 0;

  const interpretElasticity = (val: number) => {
    if (val > 1) return "Elastic (Highly Responsive)";
    if (val < 1) return "Inelastic (Low Responsiveness)";
    return "Unitary Elastic";
  };

  return (
    <div id="market-simulator-root" className="space-y-8">
      {/* Simulation 1: Market Supply and Demand Equilibrium */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">1. Interactive Supply & Demand Market Clearing Solver</h3>
        <p className="text-sm text-slate-500 mb-6">
          Set coefficients for Demand (<code className="font-mono bg-slate-50 px-1 py-0.5 rounded text-rose-500">Qd = a - bP</code>) and Supply (<code className="font-mono bg-slate-50 px-1 py-0.5 rounded text-blue-500">Qs = c + dP</code>). Use the slider to shift market price and see shortage or surplus reactions.
        </p>

        {/* Coefficients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-rose-50/50 p-3 rounded-lg border border-rose-100">
            <label className="block text-xs font-semibold text-rose-700 uppercase mb-1">Demand Base (a)</label>
            <input
              type="number"
              value={demA}
              onChange={(e) => setDemA(parseInt(e.target.value) || 0)}
              className="w-full bg-white border border-rose-200 rounded px-2.5 py-1 text-sm font-semibold text-rose-900"
            />
          </div>
          <div className="bg-rose-50/50 p-3 rounded-lg border border-rose-100">
            <label className="block text-xs font-semibold text-rose-700 uppercase mb-1">Demand Slope (b)</label>
            <input
              type="number"
              value={demB}
              onChange={(e) => setDemB(parseInt(e.target.value) || 0)}
              className="w-full bg-white border border-rose-200 rounded px-2.5 py-1 text-sm font-semibold text-rose-900"
            />
          </div>
          <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
            <label className="block text-xs font-semibold text-blue-700 uppercase mb-1">Supply Base (c)</label>
            <input
              type="number"
              value={supC}
              onChange={(e) => setSupC(parseInt(e.target.value) || 0)}
              className="w-full bg-white border border-blue-200 rounded px-2.5 py-1 text-sm font-semibold text-blue-900"
            />
          </div>
          <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
            <label className="block text-xs font-semibold text-blue-700 uppercase mb-1">Supply Slope (d)</label>
            <input
              type="number"
              value={supD}
              onChange={(e) => setSupD(parseInt(e.target.value) || 0)}
              className="w-full bg-white border border-blue-200 rounded px-2.5 py-1 text-sm font-semibold text-blue-900"
            />
          </div>
        </div>

        {/* Solver Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls & Metrics */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-slate-800 text-sm mb-4">Live Price Control (Birr/kg)</h4>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="0.5"
                  value={currentPrice}
                  onChange={(e) => setCurrentPrice(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="flex justify-between font-mono text-xs text-slate-400">
                  <span>0 Birr</span>
                  <span className="text-sm font-bold text-slate-700">{currentPrice.toFixed(1)} Birr</span>
                  <span>20 Birr</span>
                </div>
              </div>
            </div>

            {/* Equilibrium Math Output */}
            <div className="p-5 rounded-xl border border-dashed border-slate-200 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Solved Equilibrium Price:</span>
                <span className="font-mono font-bold text-slate-900">{eqPrice.toFixed(2)} Birr</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Solved Equilibrium Quantity:</span>
                <span className="font-mono font-bold text-slate-900">{eqQty.toFixed(1)} kg</span>
              </div>
              <div className="h-px bg-slate-100 my-2" />
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Qd at Price {currentPrice.toFixed(1)}:</span>
                <span className="font-mono font-bold text-slate-900">{qdCurrent.toFixed(1)} kg</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Qs at Price {currentPrice.toFixed(1)}:</span>
                <span className="font-mono font-bold text-slate-900">{qsCurrent.toFixed(1)} kg</span>
              </div>
              <div className="h-px bg-slate-100 my-2" />
              <div className="bg-amber-50/50 p-3 rounded border border-amber-100 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-amber-800">Market Position:</span>
                  <span className="text-amber-900 uppercase font-semibold">{marketPosition}</span>
                </div>
                {excessAmount > 0 && (
                  <p className="text-amber-700 mt-1 font-mono">
                    Excess Amount: <span className="font-bold">{excessAmount.toFixed(1)} kg</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Graph Screen */}
          <div className="lg:col-span-7 h-80 bg-slate-50 p-4 rounded-xl">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="demand" stroke="#64748b" fontSize={11} type="number" domain={[0, 100]} label={{ value: 'Quantity (kg)', position: 'insideBottom', offset: -10 }} />
                <YAxis dataKey="price" stroke="#64748b" fontSize={11} type="number" domain={[0, 20]} label={{ value: 'Price (Birr)', angle: -90, position: 'insideLeft', offset: 10 }} />
                
                {/* Horizontal reference line for current price slider */}
                <ReferenceLine y={currentPrice} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4 4" />

                {/* Equilibrium Reference Dot */}
                {eqPrice <= 20 && (
                  <ReferenceDot x={eqQty} y={eqPrice} r={6} fill="#10b981" stroke="none">
                    <Label value="Equilibrium" offset={10} position="top" fill="#10b981" fontWeight="bold" fontSize={11} />
                  </ReferenceDot>
                )}

                <Line type="monotone" dataKey="price" data={chartData.map(item => ({ price: item.price, demand: item.demand }))} xDataKey="demand" yDataKey="price" stroke="#ef4444" strokeWidth={2.5} dot={false} name="Demand (D)" />
                <Line type="monotone" dataKey="price" data={chartData.map(item => ({ price: item.price, supply: item.supply }))} xDataKey="supply" yDataKey="price" stroke="#3b82f6" strokeWidth={2.5} dot={false} name="Supply (S)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Simulation 2: Price Elasticity of Demand (Point and Arc) */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">2. Elasticity Calculator (Point & Arc Formula)</h3>
        <p className="text-sm text-slate-500 mb-6">
          Calculate points of Price Elasticity of Demand. Define two coordinates (<code className="font-mono bg-slate-50 px-1 py-0.5 rounded text-rose-500">P1</code> and <code className="font-mono bg-slate-50 px-1 py-0.5 rounded text-rose-500">P2</code>) and inspect elasticity metrics automatically.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Price 1 (P1) (Birr)</label>
                <input
                  type="number"
                  value={p1}
                  onChange={(e) => setP1(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold"
                />
                <span className="block text-xs text-slate-400 mt-1">Calculated Q1: <span className="font-mono font-bold">{q1.toFixed(1)} kg</span></span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Price 2 (P2) (Birr)</label>
                <input
                  type="number"
                  value={p2}
                  onChange={(e) => setP2(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold"
                />
                <span className="block text-xs text-slate-400 mt-1">Calculated Q2: <span className="font-mono font-bold">{q2.toFixed(1)} kg</span></span>
              </div>
            </div>

            {/* Calculations Outputs */}
            <div className="bg-slate-50 p-5 rounded-xl space-y-4">
              {/* Point Elasticity */}
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Point Elasticity at P1</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-900">{pointElasticity.toFixed(3)}</span>
                  <span className="text-xs font-semibold text-slate-500">({interpretElasticity(pointElasticity)})</span>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-mono">Formula: | (dQ/dP) * (P1/Q1) |</p>
              </div>

              {/* Arc Elasticity */}
              <div className="h-px bg-slate-200" />
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Arc (Midpoint) Elasticity between P1 and P2</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-900">{arcElasticity.toFixed(3)}</span>
                  <span className="text-xs font-semibold text-slate-500">({interpretElasticity(arcElasticity)})</span>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-mono">Formula: | (ΔQ/ΔP) * ((P1+P2)/(Q1+Q2)) |</p>
              </div>
            </div>
          </div>

          {/* Interactive Lesson Card */}
          <div className="p-6 rounded-xl bg-indigo-50 border border-indigo-100 text-sm text-indigo-950 space-y-4">
            <h4 className="font-bold text-indigo-900 uppercase tracking-wide text-xs">Amina's Coffee Elasticity Case:</h4>
            <p>
              In our textbook, Table 2.1 shows Amina's demand for coffee. When the price of coffee rises from 2 Birr (B) to 4 Birr (C), her quantity demanded changes from 600kg to 400kg.
            </p>
            <p>
              By applying the <strong>Arc Elasticity</strong> formula, we get a coefficient of:
            </p>
            <div className="bg-white p-3 rounded-lg border border-indigo-200 font-mono text-xs text-slate-700">
              Ep = | (400 - 600) / (2 - 4) | * | (2 + 4) / (600 + 400) | <br />
              Ep = | -200 / -2 | * | 6 / 1000 | = 100 * 0.006 = <strong>0.60</strong>
            </div>
            <p>
              A coefficient of 0.60 is less than 1, meaning Amina's coffee demand is <strong>relatively inelastic</strong> in this price range. She continues buying coffee even as prices rise!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
