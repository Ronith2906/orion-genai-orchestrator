"use client";
import { useState } from "react";
import { runTask } from "../lib/api";

export default function Page() {
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onRun = async () => {
    setLoading(true);
    try {
      const res = await runTask(goal);
      setResult(res);
    } catch (error) {
      setResult({ error: "Failed to run task" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Orion
          </h1>
          <p className="text-xl text-gray-300">Autonomous GenAI Orchestrator</p>
          <p className="text-sm text-gray-400 mt-2">
            Give Orion a goal. It will plan, run agents, and return results.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-2xl border border-white/20">
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Your Goal
          </label>
          <textarea
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg p-4 mb-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            rows={4}
            placeholder="e.g., Research top 10 AI startups in healthcare and generate a 3-slide summary."
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
          <button 
            onClick={onRun} 
            disabled={loading || !goal.trim()}
            className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "Running..." : "Run Task"}
          </button>
        </div>

        {result && (
          <div className="mt-6 bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-600">
            <h2 className="text-lg font-semibold text-white mb-3">Result</h2>
            <pre className="text-sm text-gray-300 whitespace-pre-wrap overflow-auto max-h-96">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}

