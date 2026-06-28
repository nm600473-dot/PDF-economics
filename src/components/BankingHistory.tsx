import React, { useState } from 'react';
import { ETHIOPIAN_BANKING_TIMELINE } from '../data';
import { Sparkles, Trophy, Shuffle, UserPlus, Trash2 } from 'lucide-react';

export function BankingHistory() {
  const [activeTab, setActiveTab] = useState<'timeline' | 'iqqub'>('timeline');

  // --- Iqqub Simulator State ---
  const [participants, setParticipants] = useState<string[]>([
    "Chala Berecha", "Almaz Kebede", "Leta Sera", "Enguday Ademe", "Birhanu Engidaw"
  ]);
  const [newParticipant, setNewParticipant] = useState("");
  const [contribution, setContribution] = useState(1000);
  const [winner, setWinner] = useState<string | null>(null);
  const [isSpinning, setIsSigning] = useState(false);

  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (newParticipant.trim() && !participants.includes(newParticipant.trim())) {
      setParticipants([...participants, newParticipant.trim()]);
      setNewParticipant("");
    }
  };

  const handleRemoveParticipant = (name: string) => {
    setParticipants(participants.filter(p => p !== name));
  };

  const runIqqubLottery = () => {
    if (participants.length === 0) return;
    setIsSigning(true);
    setWinner(null);
    
    // Simulate spinning delay
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * participants.length);
      setWinner(participants[randomIndex]);
      setIsSigning(false);
    }, 1500);
  };

  const totalPool = participants.length * contribution;

  return (
    <div id="banking-history-root" className="space-y-6">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'timeline' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Ethiopian Banking History Timeline
        </button>
        <button
          onClick={() => setActiveTab('iqqub')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'iqqub' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Traditional 'Iqqub' Lottery Simulator
        </button>
      </div>

      {activeTab === 'timeline' ? (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Evolution of Banking in Ethiopia (1905 - Present)</h3>
            <p className="text-sm text-slate-500">
              Modern banking in Ethiopia spans over 120 years. Browse the core developmental eras from Emperor Menelik II up to modern financial liberalization.
            </p>
          </div>

          <div className="relative border-l-2 border-slate-100 ml-4 space-y-6">
            {ETHIOPIAN_BANKING_TIMELINE.map((item, idx) => (
              <div key={idx} className="relative pl-8">
                {/* Timeline Pin */}
                <div className="absolute -left-2 top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-white flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
                
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 font-mono mb-1">{item.year}</span>
                  <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Traditional 'Iqqub' Savings Lottery Simulator</h3>
            <p className="text-sm text-slate-500">
              An 'Iqqub' is a popular rotating savings system in Ethiopia. Members contribute an equal amount weekly or monthly, and draw lots to receive the full pooled capital sum. Run a round here!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left side: Participants Manager */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                <h4 className="text-xs font-bold text-slate-600 uppercase">Iqqub Settings</h4>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Monthly Contribution (Birr)</label>
                  <input
                    type="number"
                    value={contribution}
                    onChange={(e) => setContribution(Math.max(10, parseInt(e.target.value) || 0))}
                    className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold"
                  />
                </div>
                
                <div className="h-px bg-slate-200" />

                <h4 className="text-xs font-bold text-slate-600 uppercase">Manage Members ({participants.length})</h4>
                <form onSubmit={handleAddParticipant} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={newParticipant}
                    onChange={(e) => setNewParticipant(e.target.value)}
                    className="flex-1 bg-white border border-slate-200 rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-emerald-500"
                  />
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded transition-all">
                    <UserPlus className="w-4 h-4" />
                  </button>
                </form>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {participants.map((p) => (
                    <div key={p} className="flex justify-between items-center bg-white p-2 rounded border border-slate-150 text-xs font-medium">
                      <span>{p}</span>
                      <button onClick={() => handleRemoveParticipant(p)} className="text-slate-400 hover:text-rose-500 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Lottery Board */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-100 rounded-xl min-h-[360px] text-center space-y-6">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wide">Financial Pool Box</h4>
                <div className="text-3xl font-extrabold text-emerald-600 font-mono">
                  {totalPool.toLocaleString()} Birr
                </div>
                <p className="text-xs text-slate-400">
                  {participants.length} members contributing {contribution.toLocaleString()} Birr each.
                </p>
              </div>

              {isSpinning ? (
                <div className="flex flex-col items-center space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-emerald-600" />
                  <span className="text-xs text-slate-500 font-bold animate-pulse">Spinning Iqqub Lots...</span>
                </div>
              ) : winner ? (
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4 max-w-sm animate-fade-in">
                  <div className="mx-auto w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Congratulations!</h5>
                    <p className="text-lg font-extrabold text-slate-800">{winner}</p>
                    <p className="text-xs text-slate-500">
                      Has won this round's lottery payout of <span className="font-bold text-emerald-600">{totalPool.toLocaleString()} Birr</span>!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-slate-400 space-y-2">
                  <Sparkles className="w-12 h-12 mx-auto stroke-1" />
                  <p className="text-xs font-medium">Ready for draw lots. Click spin lot below to randomly award the pooled funds!</p>
                </div>
              )}

              <button
                onClick={runIqqubLottery}
                disabled={isSpinning || participants.length === 0}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow transition-all text-xs"
              >
                <Shuffle className="w-4 h-4" />
                Spin Iqqub Lot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
