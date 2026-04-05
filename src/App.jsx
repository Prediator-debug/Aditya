import { useState } from 'react';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';
import Results from './components/Results';

function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please enter some text to analyze.');
      return;
    }
    
    // Require at least a few words to make a meaningful prediction
    if (text.split(' ').length < 5) {
      setError('Please enter a longer text snippet for accurate analysis.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to connect to the backend server.');
      }

      const data = await response.json();
      setResult({
        ...data,
        originalText: text
      });
    } catch (err) {
      setError(err.message || 'An error occurred during verification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative text-slate-200 flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-blue-500/30 overflow-hidden group">
      {/* Dynamic Background Image Layer with Hover Scale */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30 transition-transform duration-[2000ms] ease-out group-hover:scale-105"
        style={{ backgroundImage: "url('/newspaper_bg.png')" }}
      ></div>
      {/* Colored Overlay for Premium Feel and Readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#070b14]/80 via-blue-950/60 to-[#04060a]/90 pointer-events-none transition-opacity duration-1000 group-hover:opacity-70"></div>
      
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-stretch pt-8 lg:pt-0 relative z-10">
        
        {/* Left Side: Header & Input */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-8 w-full animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="flex items-center gap-4 mb-4">
               <div className="bg-blue-500/20 p-3 rounded-2xl shadow-lg ring-1 ring-blue-400/30 backdrop-blur-sm">
                  <ShieldCheck className="w-8 h-8 text-blue-400" />
               </div>
               <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                 Truth<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Guard</span>
               </h1>
            </div>
            <p className="text-lg text-slate-400 max-w-md">
              Harness advanced AI to detect sensationalism and verify the authenticity of any news excerpt in seconds.
            </p>
          </div>

          <div className="glass rounded-[2rem] p-6 sm:p-8 transform transition-all duration-500 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl">
            <form onSubmit={handleCheck}>
              <div className="mb-6 relative">
                <label htmlFor="article" className="block text-sm font-semibold text-slate-300 mb-3 ml-1">
                  Article Content
                </label>
                <textarea
                  id="article"
                  rows="7"
                  className="w-full rounded-2xl bg-slate-900/50 border border-slate-700 shadow-inner p-5 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-base resize-none"
                  placeholder="Paste the news text here to begin analysis..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="absolute bottom-4 right-5 text-xs font-semibold text-slate-500">
                  {text.split(/\s+/).filter(Boolean).length} words
                </div>
              </div>

              {error && (
                <div className="mb-6 glass-card border-l-4 border-l-red-500 p-4 rounded-xl">
                  <div className="flex items-center">
                    <ShieldAlert className="h-5 w-5 text-red-500 mr-3" />
                    <p className="text-sm text-red-200 font-medium">{error}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || text.length === 0}
                className="w-full flex justify-center items-center py-4 px-6 rounded-xl shadow-lg text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 active:translate-y-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 py-2 text-white" />
                    Analyzing Content...
                  </>
                ) : (
                  'Verify Authenticity'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Results */}
        <div className="flex-1 flex flex-col justify-center min-h-[500px] lg:min-h-0">
           {result ? (
               <Results result={result} />
           ) : (
               <div className="hidden lg:flex flex-col items-center justify-center h-full glass rounded-[2rem] p-8 text-center border-dashed border-2 border-slate-700/50 animate-in fade-in duration-1000">
                  <ShieldCheck className="w-16 h-16 text-slate-700 mb-4" />
                  <h3 className="text-xl font-bold text-slate-400 mb-2">Awaiting Input</h3>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto">Paste an article on the left to see the detailed AI analysis here.</p>
               </div>
           )}
        </div>
        
      </div>
    </div>
  );
}

export default App;
