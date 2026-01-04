
import React from 'react';

interface LandingScreenProps {
  onSignIn: () => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onSignIn }) => {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-between overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[45vh] w-full z-0 pointer-events-none opacity-40 dark:opacity-20">
        <div className="w-full h-full bg-gradient-to-b from-primary/20 to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-1 w-full flex-col items-center justify-center pt-12 px-6">
        <div className="mb-8 relative group">
          <div className="absolute -inset-1 bg-primary rounded-2xl blur opacity-25"></div>
          <div className="relative h-24 w-24 bg-surface-light dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-5xl text-primary transform -rotate-12 filled">bolt</span>
          </div>
        </div>

        <div className="flex flex-col items-center max-w-sm text-center">
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Chasr</h2>
          <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
            Never miss a <br /> follow-up
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-normal leading-relaxed px-2">
            Sign in to save your follow-ups securely and access them across devices.
          </p>
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center justify-end pb-12 px-6 gap-6 max-w-md mx-auto">
        <button 
          onClick={onSignIn}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-surface-light h-14 px-6 border border-slate-200 shadow-sm hover:shadow-md hover:bg-slate-50 transition-all active:scale-95 group"
        >
          <span className="material-symbols-outlined text-slate-800 text-[24px]">account_circle</span>
          <span className="text-slate-800 font-bold text-base tracking-wide">Continue with Google</span>
        </button>

        <div className="text-center">
          <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal max-w-xs mx-auto">
            By continuing, you agree to our 
            <a href="#" className="mx-1 text-slate-500 underline underline-offset-2">Terms of Service</a> 
            and 
            <a href="#" className="mx-1 text-slate-500 underline underline-offset-2">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingScreen;
