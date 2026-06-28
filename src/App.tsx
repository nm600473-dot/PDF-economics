import React, { useState, useEffect, useRef } from 'react';
import { CHAPTERS_DATA, Chapter, QuizQuestion } from './data';
import { UtilitySimulator } from './components/UtilitySimulator';
import { MarketSimulator } from './components/MarketSimulator';
import { ProductionSimulator } from './components/ProductionSimulator';
import { MarketStructures } from './components/MarketStructures';
import { BankingHistory } from './components/BankingHistory';
import { BusinessFeasibility } from './components/BusinessFeasibility';
import { DatabaseArchitect } from './components/DatabaseArchitect';
import { initAuth, googleSignIn, logout } from './utils/firebaseAuth';
import { createStudyGuideDoc, DocSection } from './utils/googleDocs';
import { User } from 'firebase/auth';
import { 
  BookOpen, 
  HelpCircle, 
  Sparkles, 
  Share2, 
  ChevronRight, 
  LogOut, 
  Send, 
  Loader2, 
  CheckCircle, 
  XCircle,
  FileText,
  Activity,
  User as UserIcon,
  Compass,
  Trophy,
  RotateCcw,
  TrendingDown,
  BarChart2,
  Award,
  AlertTriangle,
  Database
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function App() {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const selectedChapter = CHAPTERS_DATA.find(c => c.id === selectedChapterId) || CHAPTERS_DATA[0];
  const [mainTab, setMainTab] = useState<'study' | 'database'>('study');

  // --- Auth State ---
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // --- Chat State ---
  const [messages, setMessages] = useState<{ sender: 'user' | 'tutor'; text: string; hasError?: boolean }[]>([
    { sender: 'tutor', text: "Hello! I am your Grade 10 Economics AI Assistant. Ask me any questions you have about this unit, and I'll explain them using textbook context and fun local examples!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // --- Quiz State with persistence across units ---
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>(() => {
    try {
      const saved = localStorage.getItem('grade10_eco_quiz_answers');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [submittedQuizzes, setSubmittedQuizzes] = useState<{ [key: string]: boolean }>(() => {
    try {
      const saved = localStorage.getItem('grade10_eco_quiz_submitted');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // --- Google Docs Export State ---
  const [isExporting, setIsExporting] = useState(false);
  const [exportedDocUrl, setExportedDocUrl] = useState<string | null>(null);
  const [exportError, setExportedError] = useState<string | null>(null);

  // Initialize Auth
  useEffect(() => {
    initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
      }
    );
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      console.error('Sign-in failed:', err);
      if (err.code === 'auth/popup-closed-by-user' || err.message?.includes('popup-closed-by-user')) {
        setAuthError("Sign-in was interrupted or popups are blocked in the preview panel. Please open this application in a new tab (using the button in the top-right corner of the screen) to sign in and authorize successfully!");
      } else {
        setAuthError(err.message || "Authentication failed. If you are using the embedded preview, please open the app in a new tab to authorize.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
    setExportedDocUrl(null);
  };

  // Scroll Chat to Bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  // Handle Chat Submit
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isSending) return;

    const userText = chatInput.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput("");
    setIsSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userText,
          chapterId: selectedChapterId
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to query server.");
      }

      setMessages(prev => [...prev, { sender: 'tutor', text: data.reply }]);
    } catch (error: any) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { 
        sender: 'tutor', 
        text: `Error: ${error.message || "Failed to fetch response."}. Please make sure you have added your GEMINI_API_KEY in the Settings > Secrets menu of the AI Studio UI to activate the AI Economics Tutor!`,
        hasError: true 
      }]);
    } finally {
      setIsSending(false);
    }
  };

  // Handle Quiz selection
  const handleAnswerSelect = (qId: number, option: string) => {
    const key = `${selectedChapterId}-${qId}`;
    if (submittedQuizzes[key]) return; // locked once checked
    setUserAnswers(prev => {
      const updated = { ...prev, [key]: option };
      localStorage.setItem('grade10_eco_quiz_answers', JSON.stringify(updated));
      return updated;
    });
  };

  const checkQuizAnswer = (qId: number) => {
    const key = `${selectedChapterId}-${qId}`;
    if (!userAnswers[key]) return;
    setSubmittedQuizzes(prev => {
      const updated = { ...prev, [key]: true };
      localStorage.setItem('grade10_eco_quiz_submitted', JSON.stringify(updated));
      return updated;
    });
  };

  // Reset current Unit's Quiz
  const handleResetUnitQuiz = () => {
    setUserAnswers(prev => {
      const updated = { ...prev };
      selectedChapter.quiz.forEach(q => {
        delete updated[`${selectedChapterId}-${q.id}`];
      });
      localStorage.setItem('grade10_eco_quiz_answers', JSON.stringify(updated));
      return updated;
    });
    setSubmittedQuizzes(prev => {
      const updated = { ...prev };
      selectedChapter.quiz.forEach(q => {
        delete updated[`${selectedChapterId}-${q.id}`];
      });
      localStorage.setItem('grade10_eco_quiz_submitted', JSON.stringify(updated));
      return updated;
    });
  };

  // Reset All units progress
  const handleResetAllQuizzes = () => {
    if (window.confirm("Are you sure you want to reset all quiz progress and score history?")) {
      setUserAnswers({});
      setSubmittedQuizzes({});
      localStorage.removeItem('grade10_eco_quiz_answers');
      localStorage.removeItem('grade10_eco_quiz_submitted');
    }
  };

  // Reset Chapter states
  const handleChapterSelect = (id: number) => {
    setSelectedChapterId(id);
    setExportedDocUrl(null);
    setExportedError(null);
    // Refresh tutor initial message
    setMessages([
      { sender: 'tutor', text: `Hello! Let's study ${CHAPTERS_DATA.find(c => c.id === id)?.title}. Feel free to ask me any economics questions about this unit!` }
    ]);
  };

  // Calculate analytics for each unit
  const quizAnalytics = CHAPTERS_DATA.map(ch => {
    const totalQuestions = ch.quiz.length;
    let submittedCount = 0;
    let correctCount = 0;

    ch.quiz.forEach(q => {
      const key = `${ch.id}-${q.id}`;
      if (submittedQuizzes[key]) {
        submittedCount++;
        if (userAnswers[key] === q.correctAnswer) {
          correctCount++;
        }
      }
    });

    const percent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    return {
      id: ch.id,
      name: `U${ch.id}`,
      fullName: ch.title,
      total: totalQuestions,
      submitted: submittedCount,
      correct: correctCount,
      percent: percent,
      attempted: submittedCount > 0
    };
  });

  // Calculate global summary stats
  const totalAttemptedQuestions = quizAnalytics.reduce((acc, curr) => acc + curr.submitted, 0);
  const totalCorrectQuestions = quizAnalytics.reduce((acc, curr) => acc + curr.correct, 0);
  const overallScorePercent = totalAttemptedQuestions > 0 ? Math.round((totalCorrectQuestions / totalAttemptedQuestions) * 100) : 0;

  // Identify weak areas (attempted units with score < 75%)
  const weakAreas = quizAnalytics.filter(u => u.attempted && u.percent < 75);
  // Strong areas (attempted units with score >= 75%)
  const strongAreas = quizAnalytics.filter(u => u.attempted && u.percent >= 75);
  // Unattempted areas
  const unattemptedAreas = quizAnalytics.filter(u => !u.attempted);

  // Custom tooltip for analytics chart
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-slate-800 text-xs max-w-xs space-y-1">
          <p className="font-bold text-amber-400">{data.fullName}</p>
          {data.attempted ? (
            <>
              <p className="font-semibold">Score: <span className="text-emerald-400">{data.percent}%</span></p>
              <p className="text-slate-400">({data.correct} of {data.total} correct)</p>
              <p className="text-slate-400">Status: {data.percent >= 75 ? "🏆 Mastered" : "⚠️ Needs Revision"}</p>
            </>
          ) : (
            <p className="text-slate-400">Status: 📖 Not Attempted</p>
          )}
        </div>
      );
    }
    return null;
  };

  // Google Docs Export
  const handleExportToGoogleDocs = async () => {
    if (!accessToken) {
      alert("Please sign in with Google to enable document exports.");
      return;
    }

    setIsExporting(true);
    setExportedDocUrl(null);
    setExportedError(null);

    try {
      const docTitle = `${selectedChapter.title} - Personalized Study Guide`;
      const sections: DocSection[] = [];

      // Add general overview
      sections.push({ title: "Study Overview", type: "heading1", text: "" });
      sections.push({ title: "Topic", type: "body", text: selectedChapter.title });
      sections.push({ title: "Unit Summary", type: "heading2", text: "" });
      sections.push({ title: "", type: "body", text: selectedChapter.summary });

      // Add key terms
      sections.push({ title: "Key Curriculum Terms", type: "heading1", text: "" });
      selectedChapter.keyTerms.forEach(term => {
        sections.push({ title: "", type: "bullet", text: term });
      });

      // Add chapter objectives
      sections.push({ title: "Chapter Learning Objectives", type: "heading1", text: "" });
      selectedChapter.objectives.forEach(obj => {
        sections.push({ title: "", type: "bullet", text: obj });
      });

      // Add interactive study sections
      sections.push({ title: "Textbook Study Material", type: "heading1", text: "" });
      selectedChapter.sections.forEach(sec => {
        sections.push({ title: sec.title, type: "heading2", text: "" });
        sections.push({ title: "", type: "body", text: sec.content });
      });

      // Append custom table values depending on active chapter
      if (selectedChapterId === 1) {
        sections.push({ title: "Cardinal Utility Sample Data", type: "heading1", text: "" });
        sections.push({
          title: "",
          type: "table",
          text: "",
          tableData: [
            ["Quantity (Q)", "Total Utility (TU)", "Marginal Utility (MU)"],
            ["0", "0", "0"],
            ["1", "8", "8"],
            ["2", "15", "7"],
            ["3", "20", "5"],
            ["4", "24", "4"],
            ["5", "24", "0"],
            ["6", "22", "-2"]
          ]
        });
      } else if (selectedChapterId === 8) {
        sections.push({ title: "Startup SWOT Profile Draft", type: "heading1", text: "" });
        sections.push({ title: "", type: "bullet", text: "STRENGTH: Unique local product ingredients" });
        sections.push({ title: "", type: "bullet", text: "WEAKNESS: High initial storefront setup expenses" });
        sections.push({ title: "", type: "bullet", text: "OPPORTUNITY: Rising urban spending in Addis Ababa" });
        sections.push({ title: "", type: "bullet", text: "THREAT: Fluctuations in ingredient resource costs" });
      }

      // Execute Doc Creation
      const docUrl = await createStudyGuideDoc(accessToken, docTitle, sections);
      setExportedDocUrl(docUrl);
    } catch (err: any) {
      console.error("Export Error:", err);
      setExportedError(err.message || "An unexpected error occurred during Google Docs generation.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased">
      {/* Top Navigation Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 text-white p-2 rounded-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">Ethiopian Grade 10 Economics</h1>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Interactive Student Companion</span>
          </div>
        </div>

        {/* Auth Module */}
        <div className="flex items-center gap-3">
          {needsAuth ? (
            <button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="gsi-material-button text-xs py-1 transition-all shadow-sm flex items-center gap-2 hover:bg-slate-50"
            >
              <div className="gsi-material-button-state"></div>
              <div className="gsi-material-button-content-wrapper flex items-center gap-2">
                <div className="gsi-material-button-icon w-4 h-4">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                  </svg>
                </div>
                <span className="gsi-material-button-contents font-medium">
                  {isLoggingIn ? "Signing in..." : "Google Docs Sync"}
                </span>
              </div>
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-semibold text-slate-800">{user?.displayName}</span>
                <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Sync Active</span>
              </div>
              {user?.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || "User"} className="w-8 h-8 rounded-full border border-slate-100" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
              <button onClick={handleLogout} className="text-slate-400 hover:text-rose-500 p-1.5 transition-colors" title="Logout Sync">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Workspace Frame */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Left-Sidebar Navigation Panel */}
        <aside className="lg:col-span-3 border-r border-slate-100 bg-white p-4 overflow-y-auto max-h-[250px] lg:max-h-none space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
            <Compass className="w-4 h-4" />
            <span>Curriculum Core Units</span>
          </div>

          <div className="space-y-1">
            {CHAPTERS_DATA.map((ch) => {
              const isSelected = ch.id === selectedChapterId;
              return (
                <button
                  key={ch.id}
                  onClick={() => handleChapterSelect(ch.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-between group ${isSelected ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <span className="truncate">{ch.title}</span>
                  <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isSelected ? 'text-white opacity-100' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Canvas: Textbook Reader & Simulators */}
        <main className="lg:col-span-6 overflow-y-auto p-6 space-y-8 max-h-[calc(100vh-160px)] lg:max-h-none">
          
          {/* Main workspace navigation tabs */}
          <div className="bg-slate-100 p-1 rounded-xl flex gap-1.5 shadow-inner">
            <button
              onClick={() => setMainTab('study')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${mainTab === 'study' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              <span>📖 Study Companion</span>
            </button>
            <button
              onClick={() => setMainTab('database')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${mainTab === 'database' ? 'bg-slate-900 text-white shadow' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Database className="w-3.5 h-3.5 text-amber-500" />
              <span>⚡ Supabase DB Architect</span>
            </button>
          </div>

          {mainTab === 'database' ? (
            <DatabaseArchitect />
          ) : (
            <>
              {/* Chapter Cover banner */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 w-44 h-44 bg-emerald-500/10 rounded-full blur-2xl" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono">Ministry of Education Textbook</span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">{selectedChapter.title}</h2>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-xl">{selectedChapter.summary}</p>

            <div className="flex flex-wrap gap-2 mt-4">
              {selectedChapter.keyTerms.slice(0, 4).map(term => (
                <span key={term} className="bg-white/10 hover:bg-white/20 transition-colors text-[10px] font-semibold px-2 py-0.5 rounded text-slate-200">
                  #{term}
                </span>
              ))}
            </div>
          </div>

          {/* Objectives Box */}
          <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-3 shadow-sm">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-500" />
              <span>Unit Objectives</span>
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-medium text-slate-600">
              {selectedChapter.objectives.map((obj, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Textbook Sub-Sections */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Core Study Content</h3>
            <div className="space-y-4">
              {selectedChapter.sections.map((sec, idx) => (
                <div key={idx} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-2">
                  <h4 className="font-extrabold text-slate-800 text-sm">{sec.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">{sec.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Live Simulator Workspace Widget */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>Interactive Simulator Suite</span>
            </h3>

            {/* Render proper simulator widget depending on active chapter */}
            {selectedChapterId === 1 && <UtilitySimulator />}
            {selectedChapterId === 2 && <MarketSimulator />}
            {selectedChapterId === 3 && <ProductionSimulator />}
            {selectedChapterId === 4 && <MarketStructures />}
            {selectedChapterId === 5 && <BankingHistory />}
            {selectedChapterId >= 6 && selectedChapterId <= 7 ? (
              <div className="bg-white border border-slate-100 p-6 rounded-xl text-center space-y-2 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">The simulators are optimized for Units 1, 2, 3, 4, 5, and 8 where equations, rotators, and lots run dynamically. Use the chatbot or study guide generator to deep-dive here!</p>
              </div>
            ) : null}
            {selectedChapterId === 8 && <BusinessFeasibility />}
          </div>

          {/* Practice Quizzes Module */}
          <div className="space-y-6">
            
            {/* Score Analytics Dashboard */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-400" />
                    <h3 className="font-bold text-sm tracking-wide uppercase text-slate-200">Unit Performance Analytics</h3>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Track your progress across the Grade 10 Economics curriculum</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetAllQuizzes}
                    className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white px-2.5 py-1 rounded text-[10px] font-bold transition-all border border-white/5 cursor-pointer"
                    title="Reset all quiz progress"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset All Progress</span>
                  </button>
                </div>
              </div>

              {/* Grid of Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Overall Score</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-amber-400">{totalAttemptedQuestions > 0 ? `${overallScorePercent}%` : '--'}</span>
                    {totalAttemptedQuestions > 0 && (
                      <span className="text-[10px] text-slate-400 font-medium">({totalCorrectQuestions}/{totalAttemptedQuestions} correct)</span>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 block">
                    {totalAttemptedQuestions > 0 ? "Cumulative master rate" : "No questions answered yet"}
                  </span>
                </div>

                <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Course Completion</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-emerald-400">
                      {Math.round((quizAnalytics.filter(u => u.attempted).length / 8) * 100)}%
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">({quizAnalytics.filter(u => u.attempted).length}/8 units)</span>
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 block">Units with completed quizzes</span>
                </div>

                <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Revision Priority</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    {weakAreas.length > 0 ? (
                      <>
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span className="text-xs font-bold text-rose-300 truncate">
                          {weakAreas.length} {weakAreas.length === 1 ? 'Unit' : 'Units'} need focus
                        </span>
                      </>
                    ) : totalAttemptedQuestions > 0 ? (
                      <>
                        <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-xs font-bold text-emerald-300 truncate">All cleared! Excellent job</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="text-xs font-bold text-slate-300 truncate">Select unit to start</span>
                      </>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 block">Scores below 75% require review</span>
                </div>
              </div>

              {/* Recharts Bar Chart */}
              <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <BarChart2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Unit Mastery (Correct / Total Questions in Unit)</span>
                </h4>
                
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={quizAnalytics} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff08" />
                      <XAxis 
                        dataKey="name" 
                        tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 600 }}
                        axisLine={{ stroke: '#ffffff10' }}
                        tickLine={false}
                      />
                      <YAxis 
                        domain={[0, 100]} 
                        tick={{ fontSize: 9, fill: '#94a3b8' }} 
                        axisLine={{ stroke: '#ffffff10' }}
                        tickLine={false}
                        unit="%"
                      />
                      <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
                      <Bar dataKey="percent" radius={[4, 4, 0, 0]} barSize={24}>
                        {quizAnalytics.map((entry, index) => {
                          let fill = '#334155'; // unattempted
                          if (entry.attempted) {
                            if (entry.percent >= 75) fill = '#10b981'; // emerald-500
                            else if (entry.percent >= 50) fill = '#f59e0b'; // amber-500
                            else fill = '#f43f5e'; // rose-500
                          }
                          return <Cell key={`cell-${index}`} fill={fill} className="transition-all duration-300" />;
                        })}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend and Guide */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-3 border-t border-white/5 text-[9px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#10b981]" />
                    <span>Mastered (≥75%)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#f59e0b]" />
                    <span>Reviewing (50-74%)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#f43f5e]" />
                    <span>Weak Area (&lt;50%)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-[#334155]" />
                    <span>Not Attempted (0%)</span>
                  </div>
                </div>
              </div>

              {/* Diagnostic Guidance based on scores */}
              <div className="space-y-3">
                {weakAreas.length > 0 && (
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 text-rose-300 font-bold">
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>Focus Priority: Revision Required</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      Based on your score history, you can benefit from revising the following topics. Click a card to switch units or ask our AI Tutor!
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {weakAreas.map(u => (
                        <button
                          key={u.id}
                          onClick={() => handleChapterSelect(u.id)}
                          className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 border border-rose-500/30 rounded px-2 py-0.5 text-[10px] font-semibold transition-all flex items-center gap-1 cursor-pointer animate-pulse"
                        >
                          <span>{u.fullName}</span>
                          <span className="bg-rose-900/50 text-rose-300 px-1 rounded text-[9px]">{u.percent}%</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {strongAreas.length > 0 && weakAreas.length === 0 && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                      <Award className="w-3.5 h-3.5" />
                      <span>Excellent Performance!</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      You have mastered all attempted units so far. Complete the remaining units to ensure complete curriculum readiness.
                    </p>
                  </div>
                )}

                {unattemptedAreas.length > 0 && (
                  <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-3 space-y-1 text-xs">
                    <span className="text-slate-300 font-bold text-[11px]">Next Steps:</span>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      You have {unattemptedAreas.length} remaining units to challenge. Select a unit from the sidebar to take its quiz!
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Current Chapter's Practice Questions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-500" />
                  <span>Practice Quiz: {selectedChapter.title}</span>
                </h3>
                
                {/* Reset current Unit Quiz */}
                <button
                  onClick={handleResetUnitQuiz}
                  className="flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-slate-800 transition-colors border border-slate-200 hover:border-slate-300 rounded px-2 py-0.5 bg-slate-50 cursor-pointer"
                  title="Reset quiz for this unit"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>Reset Unit Quiz</span>
                </button>
              </div>

              <div className="space-y-4">
                {selectedChapter.quiz.map((q) => {
                  const key = `${selectedChapterId}-${q.id}`;
                  const selected = userAnswers[key];
                  const isSubmitted = submittedQuizzes[key];
                  const isCorrect = selected === q.correctAnswer;

                  return (
                    <div key={q.id} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
                      <h4 className="font-semibold text-xs text-slate-800">{q.question}</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map(opt => (
                          <button
                            key={opt}
                            onClick={() => handleAnswerSelect(q.id, opt)}
                            disabled={isSubmitted}
                            className={`text-left px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${selected === opt ? 'bg-amber-500 border-amber-500 text-white font-extrabold' : 'border-slate-200 hover:bg-slate-50 text-slate-700'}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-2">
                        {!isSubmitted ? (
                          <button
                            onClick={() => checkQuizAnswer(q.id)}
                            disabled={!selected}
                            className="bg-slate-800 hover:bg-slate-900 disabled:bg-slate-100 disabled:text-slate-400 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors cursor-pointer"
                          >
                            Check Answer
                          </button>
                        ) : (
                          <div className="flex items-start gap-2 text-xs">
                            {isCorrect ? (
                              <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                            )}
                            <div>
                              <span className={`font-bold ${isCorrect ? "text-emerald-700" : "text-rose-700"}`}>
                                {isCorrect ? "Correct!" : `Incorrect. Correct answer is "${q.correctAnswer}"`}
                              </span>
                              <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed font-light">{q.explanation}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          </>
          )}
        </main>

        {/* Right Panel: Google Docs Exporter & AI Tutor Chat */}
        <aside className="lg:col-span-3 bg-white border-l border-slate-100 p-4 flex flex-col overflow-hidden max-h-[500px] lg:max-h-none space-y-6">
          
          {/* Section 1: Study Guide Document Creator */}
          <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 space-y-3">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>Workspace Study Guide</span>
            </h4>
            
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Compile summaries, vocabulary, objectives, quiz results, and simulator tables into a beautiful Google Doc!
            </p>

            {needsAuth ? (
              <div className="space-y-2">
                <button
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-semibold py-2 rounded shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <span>Sign in with Google to Sync</span>
                  )}
                </button>
                <span className="text-[10px] text-slate-400 block text-center">Requires permission to create files in Drive</span>
                {authError && (
                  <div className="bg-rose-50 border border-rose-100 p-2.5 rounded-lg text-[11px] text-rose-800 space-y-1 mt-2">
                    <p className="font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                      <span>Authentication Issue</span>
                    </p>
                    <p className="leading-relaxed font-light">{authError}</p>
                    <p className="text-[10px] font-medium text-slate-500 border-t border-rose-100/50 pt-1 mt-1">
                      💡 Tip: Click the <strong className="text-slate-700">"Open in new tab"</strong> icon in the top-right corner of the preview to bypass iframe restrictions!
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={handleExportToGoogleDocs}
                  disabled={isExporting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white text-xs font-semibold py-2 rounded shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Creating Document...</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Export Study Guide to Docs</span>
                    </>
                  )}
                </button>

                {exportedDocUrl && (
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-center animate-fade-in">
                    <span className="text-xs text-emerald-800 font-bold block mb-1">🎉 Document Exported!</span>
                    <a
                      href={exportedDocUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-emerald-600 hover:text-emerald-700 text-xs font-bold underline block"
                    >
                      Open in Google Docs ↗
                    </a>
                  </div>
                )}

                {exportError && (
                  <div className="bg-rose-50 border border-rose-100 p-3 rounded-lg text-xs text-rose-800 text-center">
                    <span>{exportError}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section 2: Conversational AI Tutor Chat */}
          <div className="flex-1 flex flex-col border border-slate-100 rounded-xl overflow-hidden min-h-[300px] lg:min-h-0 bg-white">
            <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex items-center gap-1.5 shrink-0">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Economics AI Tutor</span>
            </div>

            {/* Conversation Flow list */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 text-xs leading-relaxed max-h-48 lg:max-h-none">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-2.5 rounded-lg max-w-[85%] ${m.sender === 'user' ? 'bg-emerald-600 text-white font-medium rounded-tr-none' : m.hasError ? 'bg-rose-50 text-rose-800 border border-rose-100' : 'bg-slate-100 text-slate-700 rounded-tl-none'}`}>
                    <p className="whitespace-pre-line">{m.text}</p>
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 p-2.5 rounded-lg text-slate-400 flex items-center gap-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Tutor is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Bottom Form field */}
            <form onSubmit={handleSendChat} className="p-2 border-t border-slate-100 flex gap-1.5 shrink-0">
              <input
                type="text"
                placeholder="Ask about LDMU, ADLI, CPI..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded px-2.5 py-1 text-xs focus:ring-1 focus:ring-emerald-500"
              />
              <button type="submit" disabled={isSending || !chatInput.trim()} className="bg-slate-800 hover:bg-slate-900 disabled:bg-slate-150 disabled:text-slate-400 text-white p-1.5 rounded transition-all">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </aside>
      </div>
    </div>
  );
}
