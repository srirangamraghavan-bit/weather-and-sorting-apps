import React from 'react';
import { Award, ExternalLink, Cloud, Code, Brain, Database, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Cloud,
  Code,
  Brain,
  Database,
};

const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-24 relative bg-slate-50/50 dark:bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Knowledge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Industry <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Professional accreditations earned from cloud providers, online academies, and tech organizations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => {
            const IconComponent = iconMap[cert.icon] || Award;
            return (
              <div
                key={idx}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-dark-border hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-4 rounded-2xl bg-gradient-to-tr ${cert.badgeColor || 'from-cyan-500 to-blue-600'} text-white shadow-md group-hover:scale-105 transition-transform flex-shrink-0`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-400">
                        {cert.organization}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                      {cert.name}
                    </h3>

                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      ID: <span className="text-slate-700 dark:text-slate-300 font-bold">{cert.credentialId}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-dark-border flex items-center justify-between">
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Credential Verified
                  </span>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500 hover:text-white dark:hover:bg-cyan-500 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
