import { ShieldAlert, ShieldCheck, AlertTriangle, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

export default function ResultsDashboard({ result }) {
  if (!result) return null;

  const { risk_score, confidence_score, scam_categories, reasoning, suspicious_phrases, recommendation } = result;

  // Determine colors based on risk score
  const isHighRisk = risk_score >= 70;
  const isMediumRisk = risk_score >= 40 && risk_score < 70;
  
  const scoreColor = isHighRisk 
    ? 'text-rose-500' 
    : isMediumRisk 
      ? 'text-amber-500' 
      : 'text-emerald-500';

  const strokeColor = isHighRisk 
    ? 'stroke-rose-500' 
    : isMediumRisk 
      ? 'stroke-amber-500' 
      : 'stroke-emerald-500';

  const bgColor = isHighRisk 
    ? 'bg-rose-500/10 border-rose-500/20' 
    : isMediumRisk 
      ? 'bg-amber-500/10 border-amber-500/20' 
      : 'bg-emerald-500/10 border-emerald-500/20';

  const StatusIcon = isHighRisk ? AlertTriangle : isMediumRisk ? AlertCircle : ShieldCheck;

  // Circular progress math
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (risk_score / 100) * circumference;

  return (
    <div className="w-full space-y-6 mt-8 animate-[fade-in_0.5s_ease-out]">
      {/* Top Row: Score & Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Risk Score Card */}
        <div className={`col-span-1 glass-card rounded-2xl p-6 flex flex-col items-center justify-center border ${bgColor}`}>
          <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-4">Risk Score</h3>
          
          <div className="relative flex items-center justify-center">
            {/* SVG Ring */}
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-gray-800"
              />
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className={`transition-all duration-1000 ease-out ${strokeColor}`}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={`text-4xl font-bold ${scoreColor}`}>{risk_score}</span>
              <span className="text-gray-500 text-xs mt-1">/ 100</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-2">
            <StatusIcon className={`w-5 h-5 ${scoreColor}`} />
            <span className={`font-medium ${scoreColor}`}>
              {isHighRisk ? 'High Risk' : isMediumRisk ? 'Medium Risk' : 'Low Risk'}
            </span>
          </div>
        </div>

        {/* Categories & Confidence */}
        <div className="col-span-1 md:col-span-2 space-y-6 flex flex-col">
          <div className="glass-card rounded-2xl p-6 flex-1 flex flex-col">
             <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-4 flex items-center gap-2">
               <Info className="w-4 h-4" /> Detected Flags
             </h3>
             <div className="flex flex-wrap gap-2 mb-6">
               {scam_categories && scam_categories.length > 0 ? (
                 scam_categories.map((cat, i) => (
                   <span key={i} className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
                     {cat}
                   </span>
                 ))
               ) : (
                 <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-1">
                   <CheckCircle2 className="w-4 h-4" /> No specific flags detected
                 </span>
               )}
             </div>

             <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-3">AI Confidence</h3>
             <div className="w-full bg-gray-800 rounded-full h-2.5 mb-1">
               <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${confidence_score}%` }}></div>
             </div>
             <div className="text-right text-xs text-gray-500">{confidence_score}% Confidence</div>
          </div>
        </div>
      </div>

      {/* Reasoning Row */}
      <div className="glass-card rounded-2xl p-6 border border-white/5">
        <h3 className="text-gray-200 text-lg font-semibold mb-3">Detailed Analysis</h3>
        <p className="text-gray-400 leading-relaxed text-sm md:text-base">
          {reasoning}
        </p>
      </div>

      {/* Suspicious Phrases (if any) */}
      {suspicious_phrases && suspicious_phrases.length > 0 && (
        <div className="glass-card rounded-2xl p-6 border-l-4 border-l-rose-500 border-t border-r border-b border-white/5">
          <h3 className="text-gray-200 text-lg font-semibold mb-3 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-500" />
            Suspicious Phrases
          </h3>
          <ul className="space-y-2">
            {suspicious_phrases.map((phrase, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                 <span className="text-rose-500 mt-0.5">•</span>
                 <span className="bg-rose-500/10 text-rose-300 px-1.5 py-0.5 rounded italic">"{phrase}"</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendation */}
      <div className={`rounded-2xl p-6 border shadow-lg ${bgColor}`}>
         <h3 className={`text-lg font-semibold mb-2 flex items-center gap-2 ${scoreColor}`}>
           <Info className="w-5 h-5" /> Recommendation
         </h3>
         <p className="text-gray-300 font-medium">{recommendation}</p>
      </div>

    </div>
  );
}
