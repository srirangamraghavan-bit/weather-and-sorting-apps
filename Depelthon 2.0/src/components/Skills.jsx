import React, { useState } from 'react';
import { 
  FileCode, Terminal, Cpu, Code, Database, Atom, Zap, Layout, 
  Palette, Server, Globe, Layers, HardDrive, Activity, Brain, 
  Sparkles, BarChart3, GitBranch, Box, Send, Cloud, Check
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  FileCode, Terminal, Cpu, Code, Database, Atom, Zap, Layout,
  Palette, Server, Globe, Layers, HardDrive, Activity, Brain,
  Sparkles, BarChart3, GitBranch, Box, Send, Cloud
};

const categories = [
  'All',
  'Programming Languages',
  'Web Development',
  'Databases',
  'AI / Machine Learning',
  'Tools & DevOps'
];

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills = selectedCategory === 'All'
    ? portfolioData.skills
    : portfolioData.skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills & <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A comprehensive list of technologies, frameworks, and engineering tools I build with.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25 font-semibold'
                  : 'bg-white dark:bg-dark-card text-slate-600 dark:text-slate-300 hover:text-cyan-500 border border-slate-200 dark:border-dark-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => {
            const IconComponent = iconMap[skill.icon] || Code;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border hover:border-cyan-500/50 dark:hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Popular Skill Badge */}
                {skill.popular && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-[10px] font-mono font-semibold">
                    <Check className="w-3 h-3" />
                    <span>Core</span>
                  </div>
                )}

                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 dark:from-cyan-500/20 dark:to-blue-500/20 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-cyan-500 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {skill.category}
                    </p>
                  </div>
                </div>

                {/* Level Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <span>Proficiency</span>
                    <span className="font-mono text-cyan-600 dark:text-cyan-400">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
