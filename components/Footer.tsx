import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 py-8 mt-12 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} DreamStream AI. All rights reserved.
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span>Powered by</span>
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Google Gemini
          </span>
          <span className="mx-2">•</span>
          <span>DreamStream Unlimited</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;