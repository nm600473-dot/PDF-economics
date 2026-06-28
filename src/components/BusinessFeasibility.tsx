import React, { useState } from 'react';
import { Target, CheckCircle2, TrendingUp, AlertCircle, Plus, Trash2 } from 'lucide-react';

interface CBAItem {
  id: string;
  name: string;
  value: number;
}

export function BusinessFeasibility() {
  const [activeSubTab, setActiveTab] = useState<'swot' | 'cba'>('swot');

  // --- SWOT State ---
  const [swot, setSwot] = useState({
    strengths: ["Unique traditional Ethiopian spice blend", "Locally sourced raw ingredients from smallholders", "Highly skilled head chef with years of experience"],
    weaknesses: ["High initial setup costs for storefront", "Limited delivery logistics", "No existing brand recognition"],
    opportunities: ["Growing urban middle class in Addis Ababa", "Export potential to the Ethiopian diaspora", "Catering corporate offices"],
    threats: ["Fluctuating crop prices due to weather changes", "Rising rent in city centers", "Competitors copying the recipe"]
  });

  const [inputVal, setInputVal] = useState({ s: "", w: "", o: "", t: "" });

  const handleAddSWOT = (key: 'strengths' | 'weaknesses' | 'opportunities' | 'threats', char: 's' | 'w' | 'o' | 't') => {
    if (inputVal[char].trim()) {
      setSwot({
        ...swot,
        [key]: [...swot[key], inputVal[char].trim()]
      });
      setInputVal({ ...inputVal, [char]: "" });
    }
  };

  const handleRemoveSWOT = (key: 'strengths' | 'weaknesses' | 'opportunities' | 'threats', index: number) => {
    setSwot({
      ...swot,
      [key]: swot[key].filter((_, i) => i !== index)
    });
  };

  // --- CBA State ---
  const [benefits, setBenefits] = useState<CBAItem[]>([
    { id: "b1", name: "Annual Food Spice Sales Revenue", value: 45000 },
    { id: "b2", name: "Delivery App Orders Income", value: 12000 },
    { id: "b3", name: "Estimated Brand Goodwill Value", value: 5000 }
  ]);

  const [costs, setCosts] = useState<CBAItem[]>([
    { id: "c1", name: "Storefront Rent and Utilities", value: 18000 },
    { id: "c2", name: "Chef and Staff Payroll", value: 15000 },
    { id: "c3", name: "Raw Spices Purchase Costs", value: 8000 },
    { id: "c4", name: "Initial Marketing and Licenses", value: 3000 }
  ]);

  const [newBenefitName, setNewBenefitName] = useState("");
  const [newBenefitVal, setNewBenefitVal] = useState(0);

  const [newCostName, setNewCostName] = useState("");
  const [newCostVal, setNewCostVal] = useState(0);

  const handleAddBenefit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBenefitName.trim() && newBenefitVal > 0) {
      setBenefits([...benefits, { id: Date.now().toString(), name: newBenefitName.trim(), value: newBenefitVal }]);
      setNewBenefitName("");
      setNewBenefitVal(0);
    }
  };

  const handleAddCost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCostName.trim() && newCostVal > 0) {
      setCosts([...costs, { id: Date.now().toString(), name: newCostName.trim(), value: newCostVal }]);
      setNewCostName("");
      setNewCostVal(0);
    }
  };

  const handleRemoveBenefit = (id: string) => {
    setBenefits(benefits.filter(item => item.id !== id));
  };

  const handleRemoveCost = (id: string) => {
    setCosts(costs.filter(item => item.id !== id));
  };

  // Calculations
  const totalBenefits = benefits.reduce((sum, item) => sum + item.value, 0);
  const totalCosts = costs.reduce((sum, item) => sum + item.value, 0);
  const bcRatio = totalCosts > 0 ? totalBenefits / totalCosts : 0;
  const isViable = bcRatio >= 1.0;

  return (
    <div id="startup-feasibility-builder" className="space-y-6">
      {/* Sub Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab('swot')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeSubTab === 'swot' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          SWOT Analysis Matrix
        </button>
        <button
          onClick={() => setActiveTab('cba')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeSubTab === 'cba' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Cost-Benefit Analysis (CBA) Board
        </button>
      </div>

      {activeSubTab === 'swot' ? (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Interactive SWOT Analysis Board</h3>
            <p className="text-sm text-slate-500">
              Formulate a SWOT Analysis for your startup. Strengths & Weaknesses are internal attributes of your project, whereas Opportunities & Threats arise from the external environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="p-5 rounded-xl border border-emerald-100 bg-emerald-50/20 space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>STRENGTHS (Internal, Positive)</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add strength"
                  value={inputVal.s}
                  onChange={(e) => setInputVal({ ...inputVal, s: e.target.value })}
                  className="flex-1 bg-white border border-slate-200 rounded px-2.5 py-1 text-xs"
                />
                <button onClick={() => handleAddSWOT('strengths', 's')} className="bg-emerald-600 hover:bg-emerald-700 text-white p-1 rounded">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1.5 text-xs">
                {swot.strengths.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center bg-white border border-slate-100 p-2 rounded">
                    <span className="text-slate-700">{item}</span>
                    <button onClick={() => handleRemoveSWOT('strengths', idx)} className="text-slate-400 hover:text-rose-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="p-5 rounded-xl border border-amber-100 bg-amber-50/10 space-y-4">
              <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span>WEAKNESSES (Internal, Negative)</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add weakness"
                  value={inputVal.w}
                  onChange={(e) => setInputVal({ ...inputVal, w: e.target.value })}
                  className="flex-1 bg-white border border-slate-200 rounded px-2.5 py-1 text-xs"
                />
                <button onClick={() => handleAddSWOT('weaknesses', 'w')} className="bg-amber-600 hover:bg-amber-700 text-white p-1 rounded">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1.5 text-xs">
                {swot.weaknesses.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center bg-white border border-slate-100 p-2 rounded">
                    <span className="text-slate-700">{item}</span>
                    <button onClick={() => handleRemoveSWOT('weaknesses', idx)} className="text-slate-400 hover:text-rose-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Opportunities */}
            <div className="p-5 rounded-xl border border-blue-100 bg-blue-50/20 space-y-4">
              <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span>OPPORTUNITIES (External, Positive)</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add opportunity"
                  value={inputVal.o}
                  onChange={(e) => setInputVal({ ...inputVal, o: e.target.value })}
                  className="flex-1 bg-white border border-slate-200 rounded px-2.5 py-1 text-xs"
                />
                <button onClick={() => handleAddSWOT('opportunities', 'o')} className="bg-blue-600 hover:bg-blue-700 text-white p-1 rounded">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1.5 text-xs">
                {swot.opportunities.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center bg-white border border-slate-100 p-2 rounded">
                    <span className="text-slate-700">{item}</span>
                    <button onClick={() => handleRemoveSWOT('opportunities', idx)} className="text-slate-400 hover:text-rose-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Threats */}
            <div className="p-5 rounded-xl border border-rose-100 bg-rose-50/10 space-y-4">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                <Target className="w-5 h-5 text-rose-600" />
                <span>THREATS (External, Negative)</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add threat"
                  value={inputVal.t}
                  onChange={(e) => setInputVal({ ...inputVal, t: e.target.value })}
                  className="flex-1 bg-white border border-slate-200 rounded px-2.5 py-1 text-xs"
                />
                <button onClick={() => handleAddSWOT('threats', 't')} className="bg-rose-600 hover:bg-rose-700 text-white p-1 rounded">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1.5 text-xs">
                {swot.threats.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center bg-white border border-slate-100 p-2 rounded">
                    <span className="text-slate-700">{item}</span>
                    <button onClick={() => handleRemoveSWOT('threats', idx)} className="text-slate-400 hover:text-rose-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Cost-Benefit Analysis (CBA) Dashboard</h3>
            <p className="text-sm text-slate-500">
              CBA is an essential tool described in the textbook (Page 172-175). List all your anticipated costs and benefits to calculate the financial viability. If the benefit-cost ratio is 1.0 or greater, the venture is considered viable!
            </p>
          </div>

          {/* Results Block */}
          <div className={`p-6 rounded-2xl border ${isViable ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100"} flex flex-col md:flex-row md:items-center md:justify-between gap-6`}>
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${isViable ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"} mb-1`}>
                {isViable ? "Feasible Project" : "Not Currently Feasible"}
              </span>
              <h4 className="text-xl font-bold text-slate-800">
                Benefit-Cost (B/C) Ratio: <span className={isViable ? "text-emerald-600" : "text-rose-600"}>{bcRatio.toFixed(2)}</span>
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                {isViable ? "This business startup plan is financially viable because benefits exceed the costs." : "Costs currently exceed your benefits. Re-evaluate expenses or find additional revenue streams."}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 font-mono text-sm text-slate-700 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Total Benefits</span>
                <span className="text-lg font-extrabold text-emerald-600">{totalBenefits.toLocaleString()} Birr</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Total Costs</span>
                <span className="text-lg font-extrabold text-rose-600">{totalCosts.toLocaleString()} Birr</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Benefits Manager */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">1. Estimated Benefits</h4>
              
              <form onSubmit={handleAddBenefit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Benefit item"
                  value={newBenefitName}
                  onChange={(e) => setNewBenefitName(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded px-2.5 py-1 text-xs"
                />
                <input
                  type="number"
                  placeholder="Val"
                  value={newBenefitVal || ""}
                  onChange={(e) => setNewBenefitVal(parseInt(e.target.value) || 0)}
                  className="w-16 bg-slate-50 border border-slate-200 rounded px-2 py-1 text-xs font-semibold"
                />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-xs font-semibold">
                  Add
                </button>
              </form>

              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {benefits.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-slate-50/50 p-2.5 rounded text-xs border border-slate-100 font-medium">
                    <span className="text-slate-700">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-emerald-600">{item.value.toLocaleString()} Birr</span>
                      <button onClick={() => handleRemoveBenefit(item.id)} className="text-slate-400 hover:text-rose-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Costs Manager */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">2. Estimated Expenses (Costs)</h4>
              
              <form onSubmit={handleAddCost} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Expense item"
                  value={newCostName}
                  onChange={(e) => setNewCostName(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded px-2.5 py-1 text-xs"
                />
                <input
                  type="number"
                  placeholder="Val"
                  value={newCostVal || ""}
                  onChange={(e) => setNewCostVal(parseInt(e.target.value) || 0)}
                  className="w-16 bg-slate-50 border border-slate-200 rounded px-2 py-1 text-xs font-semibold"
                />
                <button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded text-xs font-semibold">
                  Add
                </button>
              </form>

              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {costs.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-slate-50/50 p-2.5 rounded text-xs border border-slate-100 font-medium">
                    <span className="text-slate-700">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-rose-600">{item.value.toLocaleString()} Birr</span>
                      <button onClick={() => handleRemoveCost(item.id)} className="text-slate-400 hover:text-rose-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
