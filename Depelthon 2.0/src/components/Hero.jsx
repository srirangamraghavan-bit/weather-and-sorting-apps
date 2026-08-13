import React from 'react';
import { Github, Linkedin, Mail, FileText, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero = ({ onTriggerToast }) => {
  const { personal } = portfolioData;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    onTriggerToast('Email address copied to clipboard!', 'success');
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Background Decor Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-violet-500/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-2xl">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-semibold tracking-wide animate-pulse">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
              <span>{personal.status}</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <h2 className="text-sm sm:text-base font-mono font-medium text-cyan-600 dark:text-cyan-400 tracking-wider uppercase">
                Hello, I am
              </h2>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                <span className="text-gradient">{personal.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                {personal.title}
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {personal.subtitle}
            </p>

            {/* Location Tag */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-500" />
              <span>{personal.location}</span>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-dark-card border border-slate-300 dark:border-dark-border hover:border-cyan-500 dark:hover:border-cyan-500 text-slate-800 dark:text-slate-200 font-semibold text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-500" />
                <span>Contact Me</span>
              </a>

              <a
                href={personal.resumeUrl}
                download="S_S_S_Raghavan_Resume.pdf"
                onClick={() => onTriggerToast('Resume download started!', 'info')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-sm border border-slate-200/80 dark:border-slate-700/80 transition-colors"
              >
                <FileText className="w-4 h-4 text-violet-500" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Icons Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
              <span className="text-xs font-mono text-slate-400 font-medium mr-2">Connect:</span>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-card hover:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-dark-border transition-all"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-card hover:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-dark-border transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-card hover:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-dark-border transition-all"
                title="Copy Email Address"
              >
                <Mail className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Right Image / Avatar Container */}
          <div className="relative flex justify-center items-center">
            
            {/* Glowing Backdrop Ring for Oval */}
            <div 
              className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-blue-500 to-violet-600 blur-xl opacity-40 animate-pulse-glow"
              style={{ borderRadius: '50%' }}
            />

            {/* Large Oval Glass Box Container */}
            <div 
              className="relative w-64 h-80 sm:w-80 sm:h-[430px] p-1.5 bg-gradient-to-tr from-cyan-500 via-blue-500 to-violet-600 shadow-2xl animate-float"
              style={{ borderRadius: '50%' }}
            >
              <div 
                className="w-full h-full overflow-hidden border-4 border-white dark:border-dark-bg bg-slate-900 flex items-center justify-center"
                style={{ borderRadius: '50%' }}
              >
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600";
                  }}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Floating Glass Badges */}
            <div className="absolute -bottom-4 -left-4 glass-card px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-lg border border-white/40 dark:border-dark-border">
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <div>
                <p className="text-[10px] uppercase font-mono text-slate-400 font-semibold">Specialization</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">React & AI Systems</p>
              </div>
            </div>

            <div className="absolute -top-2 -right-4 glass-card px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-lg border border-white/40 dark:border-dark-border">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <div>
                <p className="text-[10px] uppercase font-mono text-slate-400 font-semibold">Experience</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">State Winner '25</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
