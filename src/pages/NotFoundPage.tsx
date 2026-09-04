import React from 'react';
import { Link } from '../lib/router';
import { ROUTES } from '../lib/links';
import { Terminal, Home, ArrowLeft, Search, Layers, Camera } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
      <div className="w-16 h-16 rounded-full bg-[#1F1F1F] border border-white/10 text-[#F27D26] mx-auto flex items-center justify-center">
        <Terminal className="w-8 h-8" />
      </div>

      <div className="space-y-3">
        <p className="text-xs font-mono text-[#F27D26] uppercase tracking-[0.3em] font-bold">
          Error 404 // File_Not_Found
        </p>
        <h1 className="text-3xl sm:text-5xl font-light text-[#F5F5F0] tracking-tight">
          Route Not Found in <span className="font-serif italic text-white">Directory</span>
        </h1>
        <p className="text-sm text-white/60 max-w-md mx-auto">
          The requested endpoint does not exist or has been refactored in our latest release.
        </p>
      </div>

      <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={ROUTES.HOME}
          className="px-6 py-3 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-md transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return to Workspace Home</span>
        </Link>

        <Link
          href={ROUTES.SERVICES}
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#1F1F1F] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2"
        >
          <Layers className="w-4 h-4 text-[#F27D26]" />
          <span>Browse All Services</span>
        </Link>

        <Link
          href={ROUTES.STUDIO}
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#1F1F1F] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2"
        >
          <Camera className="w-4 h-4 text-[#E4E3E0]" />
          <span>Baguiati Studio</span>
        </Link>
      </div>
    </div>
  );
};
