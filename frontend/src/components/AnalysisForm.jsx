import { useState } from 'react';
import { Loader2, ArrowRight } from 'lucide-react';

export default function AnalysisForm({ onSubmit, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full glass-card rounded-2xl p-6 relative overflow-hidden group">
      {/* Glow effect on focus - simulated with absolute divs */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none" />
      
      <div className="relative">
        <label htmlFor="description" className="sr-only">Internship Description</label>
        <textarea
          id="description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the internship description, email, or job offer here..."
          className="w-full h-48 bg-gray-900/50 text-gray-200 placeholder-gray-500 border border-gray-700/50 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none shadow-inner"
          disabled={isLoading}
        />
        
        <div className="mt-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {text.length} characters
          </div>
          
          <button
            type="submit"
            disabled={!text.trim() || isLoading}
            className="relative px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 overflow-hidden group"
          >
            {/* Button inner glow */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
