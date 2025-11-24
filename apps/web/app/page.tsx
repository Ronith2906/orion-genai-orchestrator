"use client";
import { useState } from "react";
import { runTask } from "../lib/api";

// Helper function to format markdown content
function formatContent(content: string) {
  if (!content) return "";
  
  // Split by headers and format
  const lines = content.split('\n');
  const formatted: JSX.Element[] = [];
  let currentSection: string[] = [];
  let inList = false;
  
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    
    // Handle headers
    if (trimmed.startsWith('## ')) {
      if (currentSection.length > 0) {
        formatted.push(
          <div key={`section-${idx}`} className="mb-4">
            {formatSection(currentSection.join('\n'))}
          </div>
        );
        currentSection = [];
      }
      formatted.push(
        <h2 key={`h2-${idx}`} className="text-2xl font-bold text-white mt-6 mb-4 pb-2 border-b border-purple-500/30">
          {trimmed.replace('## ', '')}
        </h2>
      );
    } else if (trimmed.startsWith('### ')) {
      if (currentSection.length > 0) {
        formatted.push(
          <div key={`section-${idx}`} className="mb-3">
            {formatSection(currentSection.join('\n'))}
          </div>
        );
        currentSection = [];
      }
      formatted.push(
        <h3 key={`h3-${idx}`} className="text-xl font-semibold text-purple-300 mt-4 mb-3">
          {trimmed.replace('### ', '')}
        </h3>
      );
    } else if (trimmed.startsWith('---')) {
      formatted.push(<hr key={`hr-${idx}`} className="my-6 border-purple-500/30" />);
    } else {
      currentSection.push(line);
    }
  });
  
  if (currentSection.length > 0) {
    formatted.push(
      <div key="final-section" className="mb-4">
        {formatSection(currentSection.join('\n'))}
      </div>
    );
  }
  
  return formatted.length > 0 ? formatted : <div className="whitespace-pre-wrap">{content}</div>;
}

function formatSection(section: string) {
  const lines = section.split('\n');
  const elements: JSX.Element[] = [];
  let currentList: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    
    if (!trimmed) {
      if (currentList.length > 0) {
        elements.push(renderList(currentList, listType!, `list-${idx}`));
        currentList = [];
        listType = null;
      }
      return;
    }
    
    // Bullet points
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      if (listType !== 'ul' && currentList.length > 0) {
        elements.push(renderList(currentList, listType!, `list-${idx}`));
        currentList = [];
      }
      listType = 'ul';
      currentList.push(trimmed.substring(2));
    }
    // Numbered lists
    else if (/^\d+\.\s/.test(trimmed)) {
      if (listType !== 'ol' && currentList.length > 0) {
        elements.push(renderList(currentList, listType!, `list-${idx}`));
        currentList = [];
      }
      listType = 'ol';
      currentList.push(trimmed.replace(/^\d+\.\s/, ''));
    }
    // Bold text
    else if (trimmed.includes('**')) {
      if (currentList.length > 0) {
        elements.push(renderList(currentList, listType!, `list-${idx}`));
        currentList = [];
        listType = null;
      }
      const parts = trimmed.split(/(\*\*.*?\*\*)/g);
      elements.push(
        <p key={`p-${idx}`} className="text-gray-200 mb-3 leading-relaxed">
          {parts.map((part, i) => 
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
            ) : (
              part
            )
          )}
        </p>
      );
    }
    // Regular paragraph
    else {
      if (currentList.length > 0) {
        elements.push(renderList(currentList, listType!, `list-${idx}`));
        currentList = [];
        listType = null;
      }
      if (trimmed) {
        elements.push(
          <p key={`p-${idx}`} className="text-gray-200 mb-3 leading-relaxed">
            {trimmed}
          </p>
        );
      }
    }
  });
  
  if (currentList.length > 0) {
    elements.push(renderList(currentList, listType!, 'final-list'));
  }
  
  return <>{elements}</>;
}

function renderList(items: string[], type: 'ul' | 'ol', key: string) {
  const ListTag = type === 'ul' ? 'ul' : 'ol';
  return (
    <ListTag key={key} className={`${type === 'ul' ? 'list-disc' : 'list-decimal'} list-inside space-y-2 text-gray-300 mb-4 ml-4`}>
      {items.map((item, idx) => (
        <li key={idx} className="leading-relaxed">
          {item.includes('**') ? (
            <>
              {item.split(/(\*\*.*?\*\*)/g).map((part, i) => 
                part.startsWith('**') && part.endsWith('**') ? (
                  <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
                ) : (
                  part
                )
              )}
            </>
          ) : (
            item
          )}
        </li>
      ))}
    </ListTag>
  );
}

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
          <div className="mt-6 space-y-6">
            {result.error ? (
              <div className="bg-red-900/50 backdrop-blur-lg rounded-xl p-6 border border-red-600">
                <h2 className="text-lg font-semibold text-red-300 mb-2">Error</h2>
                <p className="text-red-200">{result.error}</p>
              </div>
            ) : (
              <>
                {/* Execution Plan - Show First */}
                {result.plan && result.plan.tasks && result.plan.tasks.length > 0 && (
                  <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 backdrop-blur-lg rounded-xl p-6 border border-blue-500/30 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                        <span className="text-2xl">📋</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">Execution Plan</h3>
                        <p className="text-sm text-blue-300">{result.plan.task_count || result.plan.tasks.length} tasks planned</p>
                      </div>
                    </div>
                    <div className="grid gap-3">
                      {result.plan.tasks.map((task: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-3 bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-semibold mt-0.5">
                            {idx + 1}
                          </div>
                          <p className="text-gray-200 flex-1 leading-relaxed">{task}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Generated Content - Main Result */}
                {result.content && (
                  <div className="bg-slate-800/60 backdrop-blur-lg rounded-xl p-8 border border-slate-600/50 shadow-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                        <span className="text-2xl">✨</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white">Generated Content</h2>
                    </div>
                    <div className="prose prose-invert max-w-none">
                      <div className="text-gray-200">
                        {formatContent(result.content)}
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Analysis Details - Collapsible */}
                {result.analysis && (
                  <details className="bg-slate-800/50 backdrop-blur-lg rounded-xl border border-slate-600/50 overflow-hidden">
                    <summary className="p-6 cursor-pointer hover:bg-slate-700/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                          <span className="text-2xl">🔍</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Analysis Details</h3>
                          <p className="text-sm text-gray-400">Click to view insights and recommendations</p>
                        </div>
                      </div>
                    </summary>
                    <div className="p-6 pt-0 border-t border-slate-700/50">
                      {result.analysis.insights && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-green-400 mb-2 uppercase tracking-wide">Key Insights</h4>
                          <ul className="list-disc list-inside space-y-1 text-gray-300">
                            {Array.isArray(result.analysis.insights) ? (
                              result.analysis.insights.map((insight: string, idx: number) => (
                                <li key={idx}>{insight}</li>
                              ))
                            ) : (
                              <li>{String(result.analysis.insights)}</li>
                            )}
                          </ul>
                        </div>
                      )}
                      {result.analysis.recommendations && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-blue-400 mb-2 uppercase tracking-wide">Recommendations</h4>
                          <ul className="list-disc list-inside space-y-1 text-gray-300">
                            {Array.isArray(result.analysis.recommendations) ? (
                              result.analysis.recommendations.map((rec: string, idx: number) => (
                                <li key={idx}>{rec}</li>
                              ))
                            ) : (
                              <li>{String(result.analysis.recommendations)}</li>
                            )}
                          </ul>
                        </div>
                      )}
                      {result.analysis.patterns && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-purple-400 mb-2 uppercase tracking-wide">Patterns</h4>
                          <ul className="list-disc list-inside space-y-1 text-gray-300">
                            {Array.isArray(result.analysis.patterns) ? (
                              result.analysis.patterns.map((pattern: string, idx: number) => (
                                <li key={idx}>{pattern}</li>
                              ))
                            ) : (
                              <li>{String(result.analysis.patterns)}</li>
                            )}
                          </ul>
                        </div>
                      )}
                      {(!result.analysis.insights && !result.analysis.recommendations && !result.analysis.patterns) && (
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap overflow-auto max-h-64 bg-slate-900/50 p-4 rounded-lg">
                          {JSON.stringify(result.analysis, null, 2)}
                        </pre>
                      )}
                    </div>
                  </details>
                )}
                
                {/* Summary - Success Message */}
                {result.summary && (
                  <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 backdrop-blur-lg rounded-xl p-5 border border-green-500/30">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                        <span className="text-lg">✓</span>
                      </div>
                      <p className="text-green-200 font-medium">{result.summary}</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}



