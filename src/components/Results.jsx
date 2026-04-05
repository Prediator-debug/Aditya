import React from 'react';

const CustomGauge = ({ score }) => {
  const radius = 40;
  const circumference = Math.PI * radius;
  // Score is between 0 and 1
  const strokeDashoffset = circumference - (score * circumference);
  
  // Color logic based on score (higher = faker = redder)
  const color = score > 0.6 ? '#f87171' : score > 0.3 ? '#fbbf24' : '#4ade80';

  return (
    <div className="relative w-48 h-24 flex items-end justify-center overflow-hidden">
      <svg className="w-full h-full transform" viewBox="0 0 100 50">
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke="#334155"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
        />
      </svg>
      <div className="absolute bottom-[0px] flex flex-col items-center">
        <span className="text-4xl font-black text-white drop-shadow-md">
            {Math.round(score * 100)}%
        </span>
      </div>
    </div>
  );
};

const Results = ({ result }) => {
  if (!result) return null;

  const { prediction, score, suspicious_words } = result;
  
  const highlightText = (text, wordsToHighlight) => {
    if (!wordsToHighlight || wordsToHighlight.length === 0) return text;
    
    const sortedWords = [...wordsToHighlight].sort((a, b) => b.length - a.length);
    const regexPattern = sortedWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const regex = new RegExp(`\\b(${regexPattern})\\b`, 'gi');

    const parts = text.split(regex);

    return parts.map((part, index) => {
      const isMatch = sortedWords.some(word => word.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return (
          <span key={index} className="bg-red-500/20 text-red-300 font-bold px-1.5 py-0.5 rounded shadow-sm border border-red-500/30 transition-all hover:bg-red-500/30 hover:shadow-red-500/20">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const isFake = prediction === 'Fake';
  
  return (
    <div className="w-full h-full flex flex-col glass rounded-[2rem] overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500 relative">
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${isFake ? 'bg-gradient-to-r from-red-500 to-rose-600' : 'bg-gradient-to-r from-emerald-400 to-green-500'}`}></div>
      
      <div className="p-8 pb-4 flex flex-col items-center border-b border-slate-700/50">
        <h2 className={`text-2xl flex items-center font-black text-center tracking-wide mb-2 drop-shadow-sm ${isFake ? 'text-red-400' : 'text-emerald-400'}`}>
          {isFake ? 'POTENTIAL FAKE NEWS' : 'LIKELY AUTHENTIC'}
        </h2>
        <p className="text-center text-slate-400 text-sm max-w-xs">
          Based on linguistic patterns and sensationalist keyword detection.
        </p>
      </div>
      
      <div className="p-6 flex-1 flex flex-col gap-6">
        <div className="flex flex-col items-center justify-center p-4 glass-card rounded-2xl">
          <CustomGauge score={score} />
          <div className="mt-4 flex items-center gap-2">
            <span className="text-slate-400 font-medium">Model Confidence:</span>
            <span className={`font-bold ${isFake ? 'text-red-400' : 'text-emerald-400'}`}>
              {(score * 100).toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-5 flex flex-col flex-1">
          <h3 className="font-semibold text-slate-200 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-400"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
            Highlighted Phrases
          </h3>
          
          {suspicious_words && suspicious_words.length > 0 ? (
            <div className="flex flex-wrap gap-2 mb-4">
              {suspicious_words.map((word, idx) => (
                <span key={idx} className="bg-red-500/10 text-red-300 text-xs px-3 py-1.5 rounded-full border border-red-500/20 uppercase font-bold tracking-wider shadow-sm">
                  {word}
                </span>
              ))}
            </div>
          ) : (
             <div className="flex items-center justify-center h-16 text-emerald-400/70 italic text-sm text-center mb-4 border border-emerald-500/20 bg-emerald-500/5 rounded-xl">
                No major sensational keywords detected.
             </div>
          )}

          <div className="mt-auto">
             <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Excerpt Analysis</h4>
             <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/50 text-slate-300 leading-relaxed overflow-y-auto max-h-48 text-sm shadow-inner custom-scrollbar">
                {highlightText(result.originalText, suspicious_words)}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
