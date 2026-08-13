import React from 'react';
import { Code2, BrainCircuit, Zap, Layout, Target, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Code2: Code2,
  BrainCircuit: BrainCircuit,
  Zap: Zap,
  Layout: Layout,
};

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-24 relative bg-slate-50/50 dark:bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get To Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About <span className="text-gradient">Developer Profile</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A snapshot of my background, technical passion, and aspirations in software engineering.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Bio & Career Goals Card */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="glass-card p-8 rounded-3xl space-y-6 border border-slate-200/80 dark:border-dark-border">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-2 h-6 rounded-full bg-cyan-500" />
                  <span>Professional Introduction</span>
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                  {about.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-dark-border space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-2 font-mono">
                  <Target className="w-4 h-4" />
                  <span>Career Ambition & Vision</span>
                </h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {about.careerGoals}
                </p>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {about.stats.map((stat, idx) => (
                <div key={idx} className="glass-card p-5 rounded-2xl text-center hover:-translate-y-1 transition-transform border border-slate-200/80 dark:border-dark-border">
                  <p className="text-2xl sm:text-3xl font-extrabold text-gradient">{stat.value}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Strengths Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {about.strengths.map((item, idx) => {
              const IconComponent = iconMap[item.icon] || Code2;
              return (
                <div 
                  key={idx}
                  className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 hover:shadow-glow-cyan transition-all group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h4 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-cyan-500 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
