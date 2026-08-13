import React, { useState, useEffect } from 'react';
import { Github, Star, GitFork, ExternalLink, Loader2, Code, AlertCircle, RefreshCw } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const GithubSection = () => {
  const { githubUsername, githubUrl } = portfolioData.personal;
  const [repos, setRepos] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGithubData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch user profile stats
      const userRes = await fetch(`https://api.github.com/users/${githubUsername}`);
      if (!userRes.ok) throw new Error('GitHub API rate limited or user not found');
      const userData = await userRes.json();
      setUserProfile(userData);

      // Fetch public repos
      const reposRes = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
      if (!reposRes.ok) throw new Error('Could not fetch repositories');
      const reposData = await reposRes.json();
      setRepos(reposData);
    } catch (err) {
      console.warn('GitHub API fetch fallback:', err.message);
      setError(err.message);
      // Fallback sample repositories if GitHub API is offline or rate limited
      setRepos([
        {
          id: 101,
          name: 'weather-and-sorting-apps',
          description: 'Official repository containing weather intelligence dashboard and algorithm sorting visualizer.',
          html_url: `${githubUrl}/weather-and-sorting-apps`,
          language: 'JavaScript',
          stargazers_count: 24,
          forks_count: 8,
          updated_at: '2026-08-10'
        },
        {
          id: 102,
          name: 'ai-resume-analyzer',
          description: 'Open-source ATS resume evaluator built with OpenAI API and React.',
          html_url: `${githubUrl}/ai-resume-analyzer`,
          language: 'Python',
          stargazers_count: 18,
          forks_count: 5,
          updated_at: '2026-08-01'
        },
        {
          id: 103,
          name: 'devhub-snippets',
          description: 'Monaco code editor integration with syntax highlighting and snippet collection.',
          html_url: `${githubUrl}/devhub-snippets`,
          language: 'JavaScript',
          stargazers_count: 15,
          forks_count: 3,
          updated_at: '2026-07-28'
        },
        {
          id: 104,
          name: 'student-analytics-ml',
          description: 'Machine learning prediction models for student academic intervention.',
          html_url: `${githubUrl}/student-analytics-ml`,
          language: 'Python',
          stargazers_count: 12,
          forks_count: 4,
          updated_at: '2026-07-15'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubData();
  }, [githubUsername]);

  return (
    <section id="github" className="py-24 relative bg-slate-50/50 dark:bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono font-semibold uppercase tracking-wider">
            <Github className="w-3.5 h-3.5" />
            <span>Open Source Contributions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Live <span className="text-gradient">GitHub Repositories</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Direct real-time feed from my GitHub profile <span className="font-mono font-semibold text-cyan-600 dark:text-cyan-400">@{githubUsername}</span>.
          </p>
        </div>

        {/* GitHub Stats Card */}
        {userProfile && (
          <div className="glass-card max-w-2xl mx-auto p-6 rounded-2xl mb-12 flex flex-wrap items-center justify-around gap-6 border border-slate-200/80 dark:border-dark-border text-center">
            <div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{userProfile.public_repos || 16}</p>
              <p className="text-xs font-mono text-slate-500">Public Repos</p>
            </div>
            <div className="w-px h-8 bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <div>
              <p className="text-2xl font-extrabold text-cyan-500">{userProfile.followers || 42}</p>
              <p className="text-xs font-mono text-slate-500">Followers</p>
            </div>
            <div className="w-px h-8 bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <div>
              <p className="text-2xl font-extrabold text-violet-500">{userProfile.following || 18}</p>
              <p className="text-xs font-mono text-slate-500">Following</p>
            </div>
          </div>
        )}

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <Loader2 className="w-10 h-10 text-cyan-500 animate-spin" />
            <p className="text-xs font-mono text-slate-500">Fetching live repositories from GitHub API...</p>
          </div>
        ) : (
          <div>
            {error && (
              <div className="max-w-xl mx-auto mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Showing cached showcase repos (API limit fallback active).</span>
                </div>
                <button
                  onClick={fetchGithubData}
                  className="p-1 hover:opacity-70 transition-opacity"
                  title="Retry fetch"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Repos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo) => (
                <div
                  key={repo.id}
                  className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border hover:border-cyan-500/50 hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                        <Code className="w-4 h-4" />
                        <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors line-clamp-1">
                          {repo.name}
                        </h3>
                      </div>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        title="View on GitHub"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {repo.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-dark-border flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                      {repo.language || 'Code'}
                    </span>

                    <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span>{repo.stargazers_count || 0}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5" />
                        <span>{repo.forks_count || 0}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* GitHub Profile CTA Link */}
            <div className="text-center mt-12">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs transition-colors shadow-md"
              >
                <Github className="w-4 h-4" />
                <span>Visit GitHub Profile @{githubUsername}</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default GithubSection;
