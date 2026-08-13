import React from 'react';
import { GraduationCap, Calendar, Award, CheckCircle2, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            My formal engineering degree, academic milestones, and core computer science foundations.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          
          {/* Vertical Timeline Bar */}
          <div className="hidden md:block absolute top-6 bottom-6 left-[28px] w-0.5 bg-slate-200 dark:bg-slate-800" />

          {education.map((item, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row items-start gap-6 group">
              
              {/* Timeline Node Icon */}
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform z-10">
                <GraduationCap className="w-7 h-7" />
              </div>

              {/* Card Body */}
              <div className="flex-1 glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-dark-border hover:border-cyan-500/50 transition-all space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-dark-border pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mt-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{item.institution}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-mono font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      {item.grade}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* Highlights list */}
                {item.highlights && (
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-mono uppercase font-semibold text-slate-400">Key Highlights</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Education;
