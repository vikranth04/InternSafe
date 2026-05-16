import { useState } from 'react';
import { Loader2, ArrowRight, Sparkles } from 'lucide-react';

export default function PasteSection({ onSubmit, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim() && !isLoading) {
      onSubmit({ type: 'text', content: text });
    }
  };

  return (
    <div className="w-full animate-[fade-in_0.3s_ease-out]">
      <div className="relative group">
        {/* Subtle glow on focus */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the internship description, email, or offer letter here..."
          className="relative w-full h-56 bg-[#0a0a0b] text-gray-200 placeholder-gray-500 border border-white/[0.05] rounded-2xl p-5 focus:outline-none focus:border-indigo-500/50 transition-all resize-none shadow-inner text-base leading-relaxed"
          disabled={isLoading}
        />
      </div>
      
      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs font-medium text-gray-500 bg-white/[0.02] px-3 py-1.5 rounded-full border border-white/[0.05]">
          {text.length} characters
        </div>
        
        <button
          onClick={handleSubmit}
          disabled={!text.trim() || isLoading}
          className="relative px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 overflow-hidden group"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
          
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-indigo-200" />
              <span>Analyze Text</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
