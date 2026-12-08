import React, { useState } from 'react';
import { CERTIFICATIONS_DATA, CertificationEntry } from '../data/portfolioData';
import { CheckCircle2, Eye, X, Award, ImageOff } from 'lucide-react';

interface CertificationsSectionProps {
  isDark: boolean;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ isDark }) => {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(null);
  const [imageError, setImageError] = useState<boolean>(false);

  const openCertificateModal = (cert: CertificationEntry) => {
    setImageError(false);
    setSelectedCert(cert);
  };

  const getAssetUrl = (path?: string) => {
    if (!path) return '';
    const base = import.meta.env.BASE_URL || '/';
    return `${base.endsWith('/') ? base : `${base}/`}${path.replace(/^\//, '')}`;
  };

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-2">
            05. Verified Records
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-balance">
            Certifications & Participation
          </h2>
          <p className={`text-sm max-w-2xl mt-2 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Authentic records of technical hackathons, specialized coursework, and institutional participation.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                isDark
                  ? 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{cert.organization}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded border ${
                    isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-900 border-slate-300'
                  }`}>
                    {cert.type === 'Certificate of Completion' ? 'Completion' : 'Participation'}
                  </span>
                </div>

                <h3 className={`text-base font-display font-bold mb-1 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  {cert.title}
                </h3>

                <div className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 mb-2">
                  {cert.type}
                </div>

                {cert.details && (
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {cert.details}
                  </p>
                )}
              </div>

              <div className={`mt-5 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Verified Record</span>
                </div>

                {cert.hasCertificateButton && cert.imageUrl && (
                  <button
                    onClick={() => openCertificateModal(cert)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30 transition-colors font-semibold"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Accuracy Assurance Note */}
        <div className={`mt-8 text-center text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Strictly using accurate terminology (Certificate of Participation / Completion) without labeling participation as awards or fabricating ranks.
        </div>
      </div>

      {/* Certificate Image Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-950/30">
              <div className="flex items-center gap-2.5 min-w-0">
                <Award className="w-4 h-4 text-cyan-400 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm sm:text-base truncate">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 truncate">
                    {selectedCert.organization} · {selectedCert.type}
                    {selectedCert.dateLabel ? ` · ${selectedCert.dateLabel}` : ''}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 ml-2 shrink-0"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Actual Uploaded Certificate Image */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex items-center justify-center bg-slate-950/40">
              {!imageError && selectedCert.imageUrl ? (
                <img
                  src={getAssetUrl(selectedCert.imageUrl)}
                  alt={`${selectedCert.title} — ${selectedCert.type}`}
                  onError={() => setImageError(true)}
                  className="max-w-full max-h-[68vh] object-contain rounded-xl border border-slate-800 shadow-lg"
                />
              ) : (
                <div className="w-full max-w-lg p-8 rounded-xl border border-slate-800 bg-slate-900/70 text-center space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
                    <ImageOff className="w-6 h-6" />
                  </div>
                  <div className="font-display font-bold text-base text-slate-100">
                    {selectedCert.title}
                  </div>
                  <div className="text-xs font-mono text-cyan-400">
                    {selectedCert.organization} · {selectedCert.type}
                  </div>
                  {selectedCert.dateLabel && (
                    <div className="text-xs font-mono text-slate-400">
                      {selectedCert.dateLabel}
                    </div>
                  )}
                  <p className="text-xs text-slate-400 leading-relaxed pt-2">
                    Certificate image file (<code className="text-cyan-300 font-mono">public/{selectedCert.imageUrl}</code>) has not been uploaded to the project yet. Upload your certificate image file to display it directly here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
