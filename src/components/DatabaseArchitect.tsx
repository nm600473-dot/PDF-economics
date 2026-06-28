import React, { useState } from 'react';
import { 
  Database, 
  Terminal, 
  Code, 
  Copy, 
  Check, 
  Download, 
  Layers, 
  Table, 
  BookOpen, 
  HelpCircle, 
  Sparkles, 
  Award, 
  Key, 
  RefreshCw 
} from 'lucide-react';
import { 
  SUPABASE_SQL_SCHEMA, 
  getEntireRelationalDb, 
  SUBJECT_DATA, 
  UNITS_DATA, 
  CHAPTERS_DATA, 
  LESSONS_DATA, 
  TOPICS_DATA, 
  QUESTIONS_DATA, 
  FLASHCARDS_DATA, 
  QUIZZES_DATA, 
  GLOSSARY_DATA, 
  FORMULAS_DATA, 
  SEARCH_INDEX_DATA 
} from '../utils/supabaseDb';

export function DatabaseArchitect() {
  const [activeTab, setActiveTab] = useState<'schema' | 'data'>('schema');
  const [selectedTable, setSelectedTable] = useState<string>('subjects');
  const [copied, setCopied] = useState<boolean>(false);

  // Map of table names to their hydrated datasets
  const tablesMap: { [key: string]: { name: string; description: string; data: any[] | any } } = {
    subjects: {
      name: "subjects",
      description: "Stores curriculum headers, grades, codes, and master syllabus metrics.",
      data: [SUBJECT_DATA]
    },
    units: {
      name: "units",
      description: "Relational chapters/units mapping directly to the primary subject ID.",
      data: UNITS_DATA
    },
    chapters: {
      name: "chapters",
      description: "Textbook chapters providing secondary structural boundaries.",
      data: CHAPTERS_DATA
    },
    lessons: {
      name: "lessons",
      description: "Granular lesson segments with unique static UUIDs and specific objective lists.",
      data: LESSONS_DATA
    },
    topics: {
      name: "topics",
      description: "Sub-lesson conceptual topics containing target key ideas, examples, and definitions.",
      data: TOPICS_DATA
    },
    questions: {
      name: "questions",
      description: "Practice problems of diverse taxonomy (MCQ, TF, FIB, short, and challenge) to feed adaptive engines.",
      data: QUESTIONS_DATA
    },
    flashcards: {
      name: "flashcards",
      description: "Interactive learning cue cards carrying active hints and custom memorization tricks.",
      data: FLASHCARDS_DATA
    },
    quizzes: {
      name: "quizzes",
      description: "Curriculum assessment packages containing clusters of question reference keys.",
      data: QUIZZES_DATA
    },
    glossary: {
      name: "glossary",
      description: "Subject terms dictionary mapping terms to definitions with original context indicators.",
      data: GLOSSARY_DATA
    },
    formulas: {
      name: "formulas",
      description: "Mathematical equations complete with variables maps and educational use descriptions.",
      data: FORMULAS_DATA
    },
    search_index: {
      name: "search_index",
      description: "Full-text searchable index table designed to optimize vector retrieval and semantic similarity lookups.",
      data: SEARCH_INDEX_DATA
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFullJson = () => {
    const data = getEntireRelationalDb();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ethiopian_grade10_economics_supabase_db.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="supabase-db-architect" className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col min-h-[500px]">
      
      {/* DB Header */}
      <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/10 text-amber-400 p-2 rounded-xl border border-amber-500/20">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base tracking-wide flex items-center gap-1.5 text-white">
              <span>Supabase AI Learning Database Architect</span>
              <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded-full border border-emerald-500/20 font-mono font-medium uppercase">Active Schema</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">Normalized, consistent, and ready for direct import into Supabase PostgreSQL.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={downloadFullJson}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Complete Database JSON</span>
          </button>
        </div>
      </div>

      {/* Mode Select Tabs */}
      <div className="bg-slate-950/60 px-6 border-b border-slate-800 flex items-center justify-between">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('schema')}
            className={`py-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === 'schema' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>1. PostgreSQL DDL Schema</span>
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`py-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === 'data' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>2. Relational Table Datasets</span>
          </button>
        </div>

        <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">DBMS: PostgreSQL 15+</span>
      </div>

      {/* Main Panel Body */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 overflow-hidden h-[450px]">
        
        {/* VIEW 1: SQL SCHEMA */}
        {activeTab === 'schema' && (
          <div className="col-span-12 flex flex-col h-full relative overflow-hidden">
            <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
              <span className="font-mono flex items-center gap-1.5"><Code className="w-3.5 h-3.5 text-amber-400" /> init_schema.sql</span>
              <button
                onClick={() => handleCopy(SUPABASE_SQL_SCHEMA)}
                className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors bg-slate-800 px-2.5 py-1 rounded border border-slate-700 cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied!' : 'Copy SQL Script'}</span>
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] leading-relaxed bg-slate-950/40 text-slate-300 select-all whitespace-pre-wrap">
              {SUPABASE_SQL_SCHEMA}
            </div>

            <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center gap-3 shrink-0 text-xs">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
              <p className="text-slate-400 leading-normal">
                💡 <strong className="text-slate-200">How to Setup:</strong> Open your <strong className="text-amber-400">Supabase Dashboard</strong>, navigate to the <strong className="text-slate-200">SQL Editor</strong>, paste the copied script above, and hit run! All relationships, index performance layers, and security guidelines populate instantly.
              </p>
            </div>
          </div>
        )}

        {/* VIEW 2: TABLES VIEWER */}
        {activeTab === 'data' && (
          <>
            {/* Table Selector sidebar */}
            <aside className="md:col-span-4 border-r border-slate-800 bg-slate-950/20 p-4 overflow-y-auto flex gap-1.5 md:flex-col shrink-0 max-h-[100px] md:max-h-none overflow-x-auto">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hidden md:block px-2 mb-2">Relational Entities</span>
              {Object.keys(tablesMap).map((tableKey) => {
                const isSelected = selectedTable === tableKey;
                const tbl = tablesMap[tableKey];
                return (
                  <button
                    key={tableKey}
                    onClick={() => {
                      setSelectedTable(tableKey);
                      setCopied(false);
                    }}
                    className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-between group cursor-pointer whitespace-nowrap shrink-0 ${isSelected ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'}`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Table className="w-3.5 h-3.5" />
                      <span>{tbl.name}</span>
                    </span>
                    <span className="bg-slate-800 text-slate-400 text-[10px] px-1.5 py-0.5 rounded font-mono group-hover:bg-slate-700">
                      {Array.isArray(tbl.data) ? tbl.data.length : 1}
                    </span>
                  </button>
                );
              })}
            </aside>

            {/* Table details and records */}
            <div className="md:col-span-8 flex flex-col h-full overflow-hidden">
              <div className="bg-slate-950/40 p-4 border-b border-slate-800 flex items-center justify-between shrink-0">
                <div>
                  <h4 className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1">
                    <span>Dataset: {tablesMap[selectedTable].name}</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-light leading-relaxed">{tablesMap[selectedTable].description}</p>
                </div>

                <button
                  onClick={() => handleCopy(JSON.stringify(tablesMap[selectedTable].data, null, 2))}
                  className="flex items-center gap-1 text-[10px] text-slate-300 hover:text-white transition-colors bg-slate-800 px-2.5 py-1 rounded border border-slate-700 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied Table!' : 'Copy Table JSON'}</span>
                </button>
              </div>

              {/* JSON preview area */}
              <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] leading-relaxed bg-slate-950/20 text-emerald-400 select-all whitespace-pre-wrap">
                {JSON.stringify(tablesMap[selectedTable].data, null, 2)}
              </div>

              {/* Table integrity footer */}
              <div className="bg-slate-950 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 shrink-0 font-mono">
                <span>Relational Schema Connected</span>
                <span>Format: JSON array of normalized entries</span>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
