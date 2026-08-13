import React from 'react';
import { Trophy, Award, GitPullRequest, Medal, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Trophy,
  Award,
  GitPullRequest,
  Medal,
};

const Achievements = () => {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Key <span className="text-gradient-gold">Achievements</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Hackathon victories, open-source contributions, and academic excellence recognitions.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Trophy;
            return (
              <div
                key={idx}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-dark-border hover:border-amber-500/50 transition-all flex items-start gap-5 group"
              >
                <div className="p-4 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-500 text-white shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform flex-shrink-0">
                  <IconComponent className="w-7 h-7" />
                </div>

                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-mono font-bold uppercase">
                      {item.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    {item.organization}
                  </p>

                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
