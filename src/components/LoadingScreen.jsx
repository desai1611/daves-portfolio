import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show loader for 2 seconds, then trigger fade out
    const timer = setTimeout(() => {
      setFadeOut(true);
      // Wait for fade out animation to finish before notifying parent
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(finishTimer);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-brand-black transition-opacity duration-700 ease-in-out ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated outer glow circle */}
        <div className="absolute w-24 h-24 rounded-full border border-brand-green/20 animate-ping opacity-75"></div>
        
        {/* Monogram Box */}
        <div className="relative w-20 h-20 flex items-center justify-center bg-brand-near-black border-2 border-brand-green rounded-xl shadow-[0_0_20px_rgba(0,102,94,0.3)] animate-pulse">
          <span className="font-space font-bold text-4xl text-brand-green select-none">
            D.
          </span>
        </div>
        
        {/* Loading Progress Bar */}
        <div className="w-32 h-1 bg-brand-near-black rounded-full overflow-hidden mt-6 border border-brand-near-black/50">
          <div className="h-full bg-brand-green animate-[loadingBar_2s_ease-in-out_infinite] origin-left rounded-full shadow-[0_0_8px_#00665E]"></div>
        </div>
      </div>

      <style>{`
        @keyframes loadingBar {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
