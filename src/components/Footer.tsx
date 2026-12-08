import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t py-12 px-4 sm:px-6 transition-colors ${
        isDark ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Academic Note */}
        <div className="text-center md:text-left">
          <div className={`font-display font-bold text-base ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {PERSONAL_INFO.name}
          </div>
          <div className={`text-xs mt-0.5 font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            2nd-Year B.Tech CSE (AI/ML) · {PERSONAL_INFO.college}
          </div>
        </div>

        {/* Navigation Anchors */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <a href="#about" className={`transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-cyan-600'}`}>
            About
          </a>
          <a href="#projects" className={`transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-cyan-600'}`}>
            Projects
          </a>
          <a href="#hackathons" className={`transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-cyan-600'}`}>
            Hackathons
          </a>
          <a href="#skills" className={`transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-cyan-600'}`}>
            Skills
          </a>
          <a href="#certifications" className={`transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-cyan-600'}`}>
            Certifications
          </a>
          <a href="#contact" className={`transition-colors ${isDark ? 'hover:text-cyan-400' : 'hover:text-cyan-600'}`}>
            Contact
          </a>
        </div>

        {/* Socials & Back to Top */}
        <div className="flex items-center gap-3 text-xs">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-900 hover:text-cyan-400' : 'hover:bg-slate-200 hover:text-cyan-600'}`}
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-900 hover:text-cyan-400' : 'hover:bg-slate-200 hover:text-cyan-600'}`}
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-900 hover:text-cyan-400' : 'hover:bg-slate-200 hover:text-cyan-600'}`}
            aria-label="Email Contact"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            className={`p-2 rounded-lg transition-colors ml-1 ${isDark ? 'hover:bg-slate-900 hover:text-cyan-400' : 'hover:bg-slate-200 hover:text-cyan-600'}`}
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className={`max-w-6xl mx-auto mt-8 pt-6 border-t text-center text-[11px] font-mono ${isDark ? 'border-slate-900/60 text-slate-500' : 'border-slate-200 text-slate-600'}`}>
        Prepared for Microsoft Technical Evaluation & Hackathons · Strictly authentic undergraduate profile without exaggerated claims.
      </div>
    </footer>
  );
};
