import React from 'react';
import { EDUCATION_ENTRIES } from '../data/portfolioData';
import { GraduationCap, BookOpen, Heart } from 'lucide-react';

interface EducationSectionProps {
  isDark: boolean;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ isDark }) => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-semibold mb-2">
            07. Academic Foundation
          </div>
          <h2 className={`text-2xl sm:text-4xl font-display font-bold tracking-tight text-balance ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Education
          </h2>
        </div>

        {/* Education Entries Cards */}
        <div className="space-y-6 sm:space-y-8">
          {EDUCATION_ENTRIES.map((item, idx) => {
            const isNss = item.type === 'nss';

            return (
              <div
                key={idx}
                className={`p-6 sm:p-8 rounded-2xl border transition-all relative overflow-hidden ${
                  isNss ? 'mt-10 sm:mt-12' : ''
                } ${
                  isDark
                    ? 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl shrink-0 bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                      {isNss ? <Heart className="w-5 h-5" /> : idx === 1 ? <BookOpen className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-sm sm:text-base font-display font-bold ${isDark ? 'text-cyan-400' : 'text-cyan-700'}`}>
                          {item.institution}
                        </span>
                        {item.period && (
                          <>
                            <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>·</span>
                            <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                              {item.period}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className={`text-lg sm:text-xl font-display font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                        {item.qualification}
                      </h3>
                    </div>
                  </div>

                  {item.score && (
                    <div className="shrink-0">
                      <span className="inline-block text-xs font-mono px-3 py-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-bold">
                        {item.score}
                      </span>
                    </div>
                  )}
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {item.description}
                </p>

                {isNss && (
                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-cyan-600 dark:text-cyan-400 flex items-center justify-between">
                    <span>Civic Engagement & Community Welfare</span>
                    <span className="font-semibold">BVRIT Hyderabad College of Engineering for Women</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
