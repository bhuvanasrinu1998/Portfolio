import React, { useState } from 'react';
import { X, Printer, Download, Copy, Check, FileText } from 'lucide-react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  FEATURED_PROJECTS,
  NSS_DATA,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

const RESUME_HACKATHONS = [
  { event: 'Adobe University Hackathon 2026', detail: 'Participant.' },
  { event: 'Smart India Hackathon 2026', detail: 'Team Member, PyroSentinel-GIS.' },
  {
    event: 'HackWithHyderabad 3.0',
    detail: 'Participant, 8-hour technology hackathon organized at Microsoft Office, Hyderabad.',
  },
  { event: 'DEMUX 3.0', detail: 'Team Member, SmartBundle AI.' },
  { event: "NRCM's CodeStorm 2K26", detail: 'Participant, 36-hour national-level hackathon.' },
  {
    event: 'Prompt Wars',
    detail: 'Team Member, FoodLink; advanced from Round 1 to Round 2.',
  },
  { event: 'hackFront India – Edition 01, 2026', detail: 'Team Member, TETRATECHS.' },
  {
    event: 'WEB2CART / ISTE Full-Stack E-Commerce Challenge',
    detail: 'Individual Participant.',
  },
];

const RESUME_CERTIFICATIONS = [
  'Anthropic AI Fluency: Frameworks and Foundations – Certificate of Completion.',
  'TEDx BVRIT Hyderabad – Certificate of Participation.',
];

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, isDark }) => {
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const baseUrl = import.meta.env.BASE_URL || '/';
  const pdfDownloadUrl = `${baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`}Bhuvana_Kruthi_Bandarupalli_Resume.pdf`;

  const handlePrint = () => {
    window.print();
  };

  const getAtsResumeText = () => {
    const emailLine = PERSONAL_INFO.collegeEmail
      ? `${PERSONAL_INFO.email} | ${PERSONAL_INFO.collegeEmail}`
      : PERSONAL_INFO.email;

    return `BHUVANA KRUTHI BANDARUPALLI
${PERSONAL_INFO.resumeHeadline}
${emailLine}
LinkedIn: ${PERSONAL_INFO.linkedin} | GitHub: ${PERSONAL_INFO.github}

==================================================
PROFESSIONAL SUMMARY
==================================================
Second-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at BVRIT Hyderabad College of Engineering for Women, maintaining a CGPA of ${EDUCATION_DATA.cgpa}. Experienced in collaborative hackathon projects involving AI-powered e-commerce recommendations, food redistribution platforms, and industrial hazard monitoring prototypes. Interested in software development, AI/ML applications, and building practical technology solutions.

==================================================
EDUCATION
==================================================
B.Tech – Computer Science and Engineering
Specialization: Artificial Intelligence and Machine Learning
BVRIT Hyderabad College of Engineering for Women
CGPA: ${EDUCATION_DATA.cgpa} | Expected Graduation: ${EDUCATION_DATA.expectedGraduation}

==================================================
TECHNICAL SKILLS
==================================================
- Programming Languages: Python, Java, JavaScript, SQL
- Frontend: HTML, CSS, React.js, Next.js, Tailwind CSS
- Backend: Node.js, Express.js, REST APIs
- AI/ML: Artificial Intelligence, Machine Learning Fundamentals, Generative AI Concepts, AI-Powered Applications, Recommendation Systems, AI Matching Concepts
- Databases: SQL, MySQL
- Developer Tools: Git, GitHub, Visual Studio Code
- Geospatial: GIS Data Formats, Location-Based Monitoring Concepts

==================================================
PROJECTS
==================================================
SmartBundle AI – Team Project
Event: DEMUX 3.0 Hackathon
Technologies: Next.js, React, Tailwind CSS, Python, REST APIs, Git/GitHub
Repository: https://github.com/sriyukthach/SmartBundle-AI
- Developed an AI-powered e-commerce recommendation and smart bundling solution providing context-aware product suggestions.
- Designed cart-aware recommendation flows that analyze active shopping basket items and propose relevant product combinations.
- Includes a dashboard for visualizing product bundle affinity and supporting checkout value optimization.

PyroSentinel-GIS – Team Project
Event: Smart India Hackathon 2026
Technologies: Python, GIS Data Formats, Web Technologies, REST APIs, Git/GitHub
Repository: https://github.com/pvsatvika/pyrosentinel-gis
- Developed an industrial fire monitoring prototype as a team project for Smart India Hackathon 2026.
- Focused on identifying potential industrial fire hazards using location-based hazard monitoring workflows.
- Involved alert propagation logic and prototype workflows for hazard monitoring.

FoodLink – Team Project
Event: Prompt Wars
Technologies: React, JavaScript, Node.js, Express.js, Python, REST APIs, Git/GitHub
Repository: https://github.com/sriyukthach/FoodLink-AI
- Developed an AI-powered food redistribution and food-waste management platform connecting surplus food donors, NGOs, and delivery personnel.
- Implemented smart matching coordination to streamline pickup routes and reduce perishable food waste.
- Selected through Round 1 and advanced to Round 2 of Prompt Wars.

E-Commerce Interface Challenge – Individual Project
Event: WEB2CART / ISTE Full-Stack E-Commerce Challenge
- Participated as an individual developer.
- Applied web development concepts to an e-commerce interface.

==================================================
HACKATHONS & TECHNICAL COMPETITIONS
==================================================
${RESUME_HACKATHONS.map((h, i) => `${i + 1}. ${h.event} – ${h.detail}`).join('\n')}

==================================================
CERTIFICATIONS & ADDITIONAL PARTICIPATION
==================================================
${RESUME_CERTIFICATIONS.map((c) => `- ${c}`).join('\n')}

==================================================
LEADERSHIP & EXTRACURRICULAR ACTIVITIES
==================================================
National Service Scheme (NSS) – Member
BVRIT Hyderabad College of Engineering for Women.
Participates in institutional community service, social responsibility, civic awareness, and community welfare initiatives.
`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getAtsResumeText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className={`relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Action Header bar */}
        <div className="flex items-center justify-between p-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-950/30">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span className="font-display font-bold text-xs sm:text-sm">
              ATS-Friendly Resume Preview (2nd-Year CSE AI/ML)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-medium transition-colors"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <a
              href={pdfDownloadUrl}
              download="Bhuvana_Kruthi_Bandarupalli_Resume.pdf"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors"
              title="Download ATS Resume PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-medium transition-colors"
              title="Copy plaintext to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 ml-1"
              aria-label="Close resume viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ATS-Friendly Document Container */}
        <div className={`flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 text-xs sm:text-sm font-sans leading-relaxed selection:bg-cyan-500/20 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          {/* Header / Contact Information */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5 text-center sm:text-left sm:flex sm:justify-between sm:items-start">
            <div>
              <h1 className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-cyan-600 dark:text-cyan-400 mt-0.5">
                {PERSONAL_INFO.resumeHeadline}
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {PERSONAL_INFO.college}
              </p>
            </div>
            <div className={`mt-3 sm:mt-0 text-xs sm:text-right space-y-0.5 font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <div>
                Personal Email:{' '}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              {PERSONAL_INFO.collegeEmail && (
                <div>
                  College Email:{' '}
                  <a href={`mailto:${PERSONAL_INFO.collegeEmail}`} className="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold">
                    {PERSONAL_INFO.collegeEmail}
                  </a>
                </div>
              )}
              <div>
                GitHub:{' '}
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold">
                  github.com/bhuvanasrinu1998
                </a>
              </div>
              <div>
                LinkedIn:{' '}
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold">
                  linkedin.com/in/bhuvana-kruthi-bandarupalli-861b96377/
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-1.5">
              Professional Summary
            </h2>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Second-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at BVRIT Hyderabad College of Engineering for Women, maintaining a CGPA of {EDUCATION_DATA.cgpa}. Experienced in collaborative hackathon projects involving AI-powered e-commerce recommendations, food redistribution platforms, and industrial hazard monitoring prototypes. Interested in software development, AI/ML applications, and building practical technology solutions.
            </p>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-1.5">
              Education
            </h2>
            <div className="border-l-2 border-cyan-500/40 pl-3 space-y-1">
              <div className="flex flex-wrap justify-between items-baseline">
                <span className={`font-semibold text-xs sm:text-sm ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                  B.Tech – Computer Science and Engineering
                </span>
                <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-semibold">
                  Expected Graduation: {EDUCATION_DATA.expectedGraduation}
                </span>
              </div>
              <div className="flex flex-wrap justify-between items-baseline">
                <span className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Specialization: Artificial Intelligence and Machine Learning
                </span>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  CGPA: {EDUCATION_DATA.cgpa}
                </span>
              </div>
              <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {EDUCATION_DATA.institution}
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div>
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Programming Languages:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Python, Java, JavaScript, SQL</span>
              </div>
              <div>
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Frontend:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>HTML, CSS, React.js, Next.js, Tailwind CSS</span>
              </div>
              <div>
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Backend:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Node.js, Express.js, REST APIs</span>
              </div>
              <div>
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Databases:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>SQL, MySQL</span>
              </div>
              <div>
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Developer Tools:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Git, GitHub, Visual Studio Code</span>
              </div>
              <div>
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Geospatial:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>GIS Data Formats, Location-Based Monitoring Concepts</span>
              </div>
              <div className="sm:col-span-2">
                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>AI/ML:</span>{' '}
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                  Artificial Intelligence, Machine Learning Fundamentals, Generative AI Concepts, AI-Powered Applications, Recommendation Systems, AI Matching Concepts
                </span>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-2">
              Projects
            </h2>
            <div className="space-y-3">
              {FEATURED_PROJECTS.map((proj) => (
                <div key={proj.id} className="border-l-2 border-slate-600 dark:border-slate-700 pl-3">
                  <div className="flex flex-wrap items-baseline justify-between">
                    <span className={`font-semibold text-xs sm:text-sm ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                      {proj.title} –{' '}
                      <span className="text-cyan-600 dark:text-cyan-400 font-mono text-[11px] font-semibold">
                        {proj.type === 'TEAM PROJECT' ? 'Team Project' : 'Individual Project'}
                      </span>
                    </span>
                    <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{proj.event}</span>
                  </div>
                  <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{proj.description}</p>
                  <div className={`text-[11px] font-mono mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Technologies: {proj.technologies.join(', ')} ·{' '}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold"
                    >
                      {proj.githubUrl}
                    </a>
                  </div>
                  {proj.milestone && (
                    <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                      {proj.milestone}
                    </div>
                  )}
                </div>
              ))}

              {/* Project 4: WEB2CART Individual Project */}
              <div className="border-l-2 border-slate-600 dark:border-slate-700 pl-3">
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className={`font-semibold text-xs sm:text-sm ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                    E-Commerce Interface Challenge –{' '}
                    <span className="text-cyan-600 dark:text-cyan-400 font-mono text-[11px] font-semibold">
                      Individual Project
                    </span>
                  </span>
                  <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    WEB2CART / ISTE Full-Stack E-Commerce Challenge
                  </span>
                </div>
                <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Participated as an individual developer. Applied web development concepts to an e-commerce interface.
                </p>
              </div>
            </div>
          </section>

          {/* Hackathons & Technical Competitions */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-2">
              Hackathons & Technical Competitions
            </h2>
            <div className="space-y-1.5 text-xs">
              {RESUME_HACKATHONS.map((h, idx) => (
                <div key={idx}>
                  <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{h.event}</span>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-600'}> – {h.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Additional Participation (no hackathon duplication) */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-2">
              Certifications & Additional Participation
            </h2>
            <ul className="list-disc list-inside text-xs space-y-1">
              {RESUME_CERTIFICATIONS.map((cert, idx) => (
                <li key={idx} className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                  {cert}
                </li>
              ))}
            </ul>
          </section>

          {/* Leadership & Extracurricular Activities */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold mb-1.5">
              Leadership & Extracurricular Activities
            </h2>
            <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <strong className={isDark ? 'text-slate-200 font-semibold' : 'text-slate-900 font-bold'}>{NSS_DATA.organization} – {NSS_DATA.role}</strong>, {NSS_DATA.institution}.
              <p className={`mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Participates in institutional community service, social responsibility, civic awareness, and community welfare initiatives.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
