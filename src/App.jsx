import React from 'react';
import { Brain, CheckCircle2, Code, Info, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { useMathQuiz } from './hooks/useMathQuiz';

function App() {
  const {
    difficulty,
    question, // Acesta este acum direct string-ul cu ecuația (ex: "5 + 3 * 2")
    userAnswer,
    setUserAnswer,
    score,
    history,
    lastHookTriggered,
    inputRef,
    handleDifficultyChange,
    submitAnswer,
    clearStats
  } = useMathQuiz();

  return (
    <div className="min-h-screen bg-[#0f0a15] text-[#f4effa] p-4 md:p-8 max-w-5xl mx-auto space-y-6">

      <header className="flex items-center justify-between pb-4 border-b border-[#2e1f3c]">
        <div className="flex items-center gap-3">
          <Brain className="text-[#f4b3c2] w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#f4b3c2] to-[#d6bbf2] bg-clip-text text-transparent">
            MindSprint Math
          </h1>
        </div>

      </header>

      <section className="bg-[#251633]/60 border border-[#f4b3c2]/20 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 backdrop-blur-sm">
        <div className="flex items-start gap-3">
          <Code className="text-[#f4b3c2] w-6 h-6 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-sm font-bold text-[#f4b3c2] font-mono uppercase tracking-wide">Framework PoC Dashboard</h2>
            <p className="text-xs text-[#c3b4d6] mt-0.5">
              Encapsulated Logic inside <span className="text-[#d6bbf2] font-mono">useMathQuiz()</span> custom hook.
            </p>
          </div>
        </div>
        <div className="bg-[#0b0710] border border-[#3c2a4f] px-4 py-2 rounded-lg font-mono text-xs w-full md:w-auto flex items-center gap-2 shadow-inner">
          <Sparkles className="w-3 h-3 text-[#d6bbf2] animate-pulse" />
          <span className="text-[#a295b5]">Active Hook Lifecycle:</span>{' '}
          <span className="text-[#f4b3c2] font-bold">{lastHookTriggered}</span>
        </div>
      </section>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Left Column: Config and Controls */}
        <div className="space-y-6">
          {/* Difficulty Selector */}
          <div className="bg-[#1c1226] p-5 rounded-xl border border-[#332244] shadow-lg">
            <div className="flex items-center gap-2 mb-3 text-[#e1c5ff]">
              <Layers className="w-4 h-4 text-[#f4b3c2]" />
              <h2 className="text-sm font-semibold uppercase tracking-wider">Difficulty</h2>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => handleDifficultyChange(diff)}
                  className={`py-1.5 px-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                    difficulty === diff
                      ? 'bg-gradient-to-r from-[#f4b3c2] to-[#d6bbf2] text-[#1c1226] border-transparent shadow-md'
                      : 'bg-[#0f0a15] text-[#c3b4d6] border-[#3c2a4f] hover:border-[#6d528a]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Score Card */}
          <div className="bg-[#1c1226] p-5 rounded-xl border border-[#332244] flex items-center justify-between shadow-lg">
            <div>
              <div className="flex items-center gap-1">
                <p className="text-sm text-[#a295b5]">Current Score</p>
                <div className="group relative cursor-help">
                  <Info className="w-3 h-3 text-[#d6bbf2]" />
                  <span className="absolute bottom-full left-0 mb-2 w-52 p-2 bg-[#0b0710] text-[10px] rounded hidden group-hover:block font-mono border border-[#332244] text-[#c3b4d6] z-10 shadow-xl">
                    Internal calculation uses [useMemo] to instantly evaluate answers without causing structural multi-re-renders.
                  </span>
                </div>
              </div>
              <p className="text-3xl font-extrabold text-[#f4b3c2] mt-1">
                {score} <span className="text-sm font-normal text-[#a295b5]">correct</span>
              </p>
            </div>
            <CheckCircle2 className="text-[#6d528a] w-8 h-8" />
          </div>

          {/* Main Exercise Box */}
          <div className="bg-[#1c1226] p-5 rounded-xl border border-[#332244] shadow-lg text-center">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#a295b5] mb-2">Solve this drill</h2>

            {/* AM CORECTAT AICI: Afișăm direct string-ul 'question' primit de la hook */}
            <div className="bg-[#0f0a15] rounded-xl py-6 border border-[#2e1f3c] text-2xl font-mono font-bold text-[#e1c5ff] mb-4 shadow-inner tracking-wide px-2">
              {question ? `${question} = ?` : "Generating..."}
            </div>

            <form onSubmit={submitAnswer} className="space-y-4">
              <input
                ref={inputRef}
                type="number"
                placeholder="Enter answer..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full bg-[#0f0a15] border border-[#3c2a4f] rounded-lg px-3 py-2.5 text-center text-lg font-mono focus:outline-none focus:border-[#f4b3c2] text-[#f4effa]"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#f4b3c2] to-[#d6bbf2] hover:opacity-90 text-[#1c1226] font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all text-sm shadow-md cursor-pointer"
              >
                Submit Answer
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Session Logs */}
        <div className="md:col-span-2">
          <div className="bg-[#1c1226] p-5 rounded-xl border border-[#332244] h-full min-h-[350px] shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#e1c5ff]">Session Logs</h2>
                {history.length > 0 && (
                  <button
                    onClick={clearStats}
                    className="text-xs text-[#a295b5] hover:text-[#f4b3c2] flex items-center gap-1 font-mono transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Clear Stats
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="text-center py-16 text-[#6d528a]">
                  <Brain className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm font-medium">No attempts recorded in this session.</p>
                  <p className="text-xs mt-1 text-[#553e6b]">Select a difficulty and submit an answer.</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                  {history.map((log) => (
                    <div
                      key={log.id}
                      className={`flex items-center justify-between bg-[#0f0a15] p-3 rounded-lg border transition-all shadow-sm ${
                        log.isCorrect ? 'border-emerald-500/20' : 'border-rose-500/20'
                      }`}
                    >
                      <div>
                        <h3 className="font-mono text-sm text-[#f4effa]">{log.expression}</h3>
                        <p className="text-[10px] text-[#6d528a] font-mono mt-0.5">
                          Status: {log.isCorrect ? '✅ Passed' : '❌ Failed'}
                        </p>
                      </div>
                      <div className="text-right font-mono text-xs">
                        <div>Your Input: <span className={log.isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>{log.yourAnswer}</span></div>
                        {!log.isCorrect && <div className="text-[#a295b5] text-[10px]">Expected: {log.correctAnswer}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;