import { useState } from 'react';
import { ShieldCheck, Sparkles, UploadCloud, FileText, AlertCircle, X, Server, Database, BrainCircuit, CheckCircle } from 'lucide-react';
import PasteSection from './components/PasteSection';
import UploadSection from './components/UploadSection';
import ResultsDashboard from './components/ResultsDashboard';
import { analyzeText, uploadDocument } from './services/api';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  // We will integrate the actual API call in Step 10
  const handleAnalyze = async (data) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    try {
      let responseData;
      
      if (data.type === 'text') {
        // Call the analyze text API
        responseData = await analyzeText(data.content);
      } else if (data.type === 'file') {
        // Call the document upload API (which now also analyzes!)
        responseData = await uploadDocument(data.content);
      }
      
      setResult(responseData);
      
    } catch (err) {
      console.error("API Error:", err);
      // Try to extract the FastAPI error detail
      const errorMessage = err.response?.data?.detail || err.message || "An error occurred connecting to the backend.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      
      {/* Background Gradients (Perplexity/SaaS style) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b border-white/[0.05] bg-[#0a0a0b]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">InternSafe<span className="text-indigo-400">.ai</span></span>
          </div>
          <nav className="flex items-center gap-6">
            <button 
              onClick={() => setIsHowItWorksOpen(true)}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              How it works
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-20 flex flex-col items-center relative z-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mb-14 space-y-6 animate-float">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.05] text-gray-300 text-sm font-medium mb-4 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI-Powered Scam Detection Engine</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Don't get scammed on <br/>
            <span className="text-gradient">your next internship.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Upload an offer letter or paste an email. Our military-grade AI analyzes the text, cross-references known threat patterns, and gives you a definitive safety score.
          </p>
        </div>

        {/* Input Area */}
        <div className="w-full max-w-3xl glass-panel rounded-3xl p-2 glow-effect">
          <div className="bg-[#0f0f11] rounded-[1.25rem] p-6 md:p-8 border border-white/[0.02]">
            
            {/* Input Forms Stacked */}
            <div className="space-y-6">
              <UploadSection onSubmit={handleAnalyze} isLoading={isLoading} />
              
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-white/[0.05]"></div>
                <span className="shrink-0 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">OR</span>
                <div className="flex-grow border-t border-white/[0.05]"></div>
              </div>

              <PasteSection onSubmit={handleAnalyze} isLoading={isLoading} />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 animate-[fade-in_0.3s_ease-out]">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div className="text-rose-400 text-sm">
                  <span className="font-semibold block mb-1">Analysis Failed</span>
                  {error}
                </div>
              </div>
            )}
            
          </div>
        </div>

        {/* Results Area */}
        {result && (
           <div className="w-full mt-12">
             <ResultsDashboard result={result} />
           </div>
        )}

      </main>

      {/* Footer */}
      <footer className="w-full py-8 text-center text-sm text-gray-500 border-t border-white/[0.05] bg-[#0a0a0b]/50 mt-12 relative z-10">
        <p>&copy; {new Date().getFullYear()} InternSafe AI. Built for security.</p>
      </footer>

      {/* How it Works Modal */}
      {isHowItWorksOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsHowItWorksOpen(false)}
          />
          <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#0a0a0b] border border-white/[0.1] rounded-3xl shadow-2xl overflow-hidden animate-[fade-in_0.2s_ease-out]">
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between p-6 border-b border-white/[0.05]">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-400" />
                How InternSafe AI Works
              </h2>
              <button 
                onClick={() => setIsHowItWorksOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Body - Made Scrollable */}
            <div className="p-6 space-y-8 overflow-y-auto flex-1 custom-scrollbar">
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                
                {/* Step 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-indigo-500 bg-[#0f0f11] text-indigo-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl border border-white/[0.05] shadow">
                    <h3 className="font-semibold text-white text-sm mb-1">1. Data Extraction</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      You paste an email or upload an offer letter. We instantly extract and sanitize the raw text for secure analysis.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-cyan-500 bg-[#0f0f11] text-cyan-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                    <Database className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl border border-white/[0.05] shadow">
                    <h3 className="font-semibold text-white text-sm mb-1">2. RAG Vector Search</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      We query ChromaDB to cross-reference your text against thousands of known phishing templates and employment scams.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-purple-500 bg-[#0f0f11] text-purple-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                    <Server className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl border border-white/[0.05] shadow">
                    <h3 className="font-semibold text-white text-sm mb-1">3. Gemini LLM Analysis</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Google's Gemini AI reads the context and identifies psychological manipulation, fake urgency, and advance fee requests.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-emerald-500 bg-[#0f0f11] text-emerald-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl border border-white/[0.05] shadow">
                    <h3 className="font-semibold text-white text-sm mb-1">4. Risk Scoring</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      You receive a definitive 0-100 Risk Score, threat category badges, and actionable recommendations.
                    </p>
                  </div>
                </div>

              </div>
            </div>
            
            {/* Footer */}
            <div className="shrink-0 p-4 border-t border-white/[0.05] bg-white/[0.02] flex items-center justify-between">
              <p className="text-xs text-gray-500">Built with FastAPI, React, and Tailwind CSS.</p>
              <button 
                onClick={() => setIsHowItWorksOpen(false)}
                className="px-4 py-2 bg-white/[0.05] hover:bg-white/[0.1] text-white text-sm font-medium rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
