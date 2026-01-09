
import React, { useState } from 'react';
import { generateStreamlitCode } from './services/geminiService';
import { CodeBlock } from './components/CodeBlock';
import { AnalysisResult, AppStatus } from './types';

const App: React.FC = () => {
  const [url, setUrl] = useState('https://docs.google.com/presentation/d/1KSJCl10LLmo3HmiK1jOa5UXcU0f0D523/edit?usp=drive_link');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setStatus(AppStatus.LOADING);
    setError(null);
    
    try {
      const data = await generateStreamlitCode(url);
      setResult(data);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the document. Ensure it is shared correctly or try a different URL.');
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">PPTX <span className="text-indigo-600">to</span> Streamlit</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero & Input */}
        <section className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Convert Presentations to Web Apps
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Paste your Google Slides or PowerPoint link below. Gemini will analyze the content and generate ready-to-use Streamlit Python code.
          </p>

          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste your presentation link here..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            />
            <button
              type="submit"
              disabled={status === AppStatus.LOADING}
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors shadow-lg flex items-center justify-center"
            >
              {status === AppStatus.LOADING ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : 'Generate Code'}
            </button>
          </form>
          {error && <p className="mt-4 text-red-600 bg-red-50 py-2 px-4 rounded-lg inline-block border border-red-100">{error}</p>}
        </section>

        {/* Results Area */}
        {result && status === AppStatus.SUCCESS && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Summary Card */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">Presentation Title</h3>
                  <p className="text-xl font-bold text-slate-800">{result.title}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">Analysis Summary</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{result.summary}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-3">Implemented Features</h3>
                  <ul className="space-y-2">
                    {result.keyFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-600">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Code Preview */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-800">Generated app.py</h3>
                  <div className="flex space-x-2">
                    <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded font-medium">Streamlit 1.30+</span>
                    <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded font-medium">Python 3.9+</span>
                  </div>
                </div>
                <CodeBlock code={result.pythonCode} />
                
                <div className="bg-slate-100 p-4 rounded-xl text-sm text-slate-600 flex items-start space-x-3">
                  <svg className="w-6 h-6 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>
                    <strong>How to run:</strong> Save the code above as <code>app.py</code> and execute <code>pip install streamlit</code> followed by <code>streamlit run app.py</code> in your terminal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!result && status === AppStatus.IDLE && (
          <div className="flex flex-col items-center justify-center py-20 opacity-50">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-slate-500 italic">No analysis performed yet.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 border-t border-slate-200 text-center">
        <p className="text-slate-500 text-sm">Powered by Google Gemini 3 Pro & Streamlit</p>
      </footer>
    </div>
  );
};

export default App;
