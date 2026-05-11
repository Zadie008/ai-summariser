import { useState, useEffect, useRef } from "react";

function App() {
  // State variables
  const [text, setText] = useState("");           // User input
  const [summary, setSummary] = useState("");     
  const [loading, setLoading] = useState(false);  
  const [error, setError] = useState("");         
  const [aiReady, setAiReady] = useState(false);  
  const starsGenerated = useRef(false);           // prevents duplication for stars

  // Check if Puter.ai is ready and available
  useEffect(() => {
    const checkReady = setInterval(() => {
      // Check if window.puter and its AI chat function exist
      if (window.puter && window.puter.ai && typeof window.puter.ai.chat === "function") {
        setAiReady(true);      
        clearInterval(checkReady);
      }
    }, 300);
    
    return () => clearInterval(checkReady);
  }, []);

  // Function to send text to AI and get summary
  const summarizeText = async () => {
    setLoading(true);    
    setSummary("");       
    setError("");         

    try {
      // Send to AI 
      const response = await window.puter.ai.chat(`Please summarize this: ${text}`);
      // Extract summary from response (handles different response formats)
      setSummary(response.message?.content || response.message || response || "No summary returned");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);  
    }
  };

  useEffect(() => {
    if (!starsGenerated.current) { 
      starsGenerated.current = true; 
      const starContainer = document.getElementById("star-container");
      
      if (starContainer) {
        for (let i = 0; i < 200; i++) {
          const star = document.createElement("div");
          star.className = "absolute bg-white rounded-full";
          
          // Random star size
          const size = Math.random() * 3 + 1;
          star.style.width = size + "px";
          star.style.height = size + "px";
          
          // Random position
          star.style.top = Math.random() * 100 + "%";
          star.style.left = Math.random() * 100 + "%";
          star.style.opacity = Math.random() * 0.7 + 0.3;
          
          // Enhanced glow effect with larger blur and brighter white/yellow tint
          const glowIntensity = Math.random() * 6 + 3; // Random glow between 3-9px
          star.style.boxShadow = `0 0 ${glowIntensity}px ${glowIntensity / 2}px rgba(233, 226, 211, 0)`;
          
          starContainer.appendChild(star);
        }
        
          for (let i = 0; i < 15; i++) {
          const heroStar = document.createElement("div");
          heroStar.className = "absolute bg-white rounded-full";
          heroStar.style.width = "2px";
          heroStar.style.height = "2px";
          heroStar.style.top = Math.random() * 100 + "%";
          heroStar.style.left = Math.random() * 100 + "%";
          heroStar.style.opacity = Math.random() * 0.8 + 0.5;
          heroStar.style.boxShadow = `0 0 ${Math.random() * 8 + 5}px ${Math.random() * 4 + 2}px rgba(254, 254, 254, 0)`;
          starContainer.appendChild(heroStar);
        }
      }
    }
  }, []);
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">    
      <div id="star-container" className="fixed inset-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center p-3 gap-6 min-h-screen">
        {/* Solid purple title - no animation, just clean bold text */}
        <h1 className="text-6xl sm:text-8xl text-purple-600 font-bold text-center">
          AI Text Summariser
        </h1>
        <div
          className={`px-4 py-2 rounded-full text-sm ${
            aiReady
              ? "bg-green-500/20 text-green-300 border border-green-500/30"
              : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
          }`}
        >
          {aiReady ? "AI Ready" : "Waiting for AI..."}
        </div>
        <div className="w-full max-w-2xl bg-gray-900/50 backdrop-blur-md border border-gray-700 rounded-3xl p-6 shadow-2xl">
          <textarea
            className="w-full h-40 p-4 bg-gray-800/80 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300 disabled:opacity-50 resize-none"
            placeholder="Paste your text here... (articles, notes, or any long content)"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={!aiReady}
          />
          <button
            onClick={summarizeText}
            className="mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-full sm:w-auto"
            disabled={!aiReady || loading || !text.trim()}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full"></div>
                Summarizing...
              </div>
            ) : (
              "Summarize"
            )}
          </button>
          <div className="mt-6 space-y-4 text-white">
            {summary && (
              <div className="p-4 bg-gray-800/60 border border-gray-700 rounded-xl whitespace-pre-wrap">
                <strong className="text-purple-400">Summary:</strong>
                <div className="mt-2">{summary}</div>
              </div>
            )}
            {error && (
              <div className="p-4 bg-red-900/50 text-red-200 border border-red-700 rounded-xl">
                <strong>Error:</strong> {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;