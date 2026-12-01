import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ArrowUpRight, FolderGit2, Terminal } from 'lucide-react';
import { portfolioData, GitHubRepoItem } from '../data/portfolioData';

type CategoryFilter = 'All' | GitHubRepoItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'AI & Agents',
  'Computer Vision',
  'Data & ML',
  'Full-Stack & Systems',
];

const getLanguageColor = (language: string): string => {
  if (language.includes('Python')) return 'bg-sky-400';
  if (language.includes('TypeScript')) return 'bg-indigo-400';
  if (language.includes('Jupyter')) return 'bg-amber-400';
  if (language.includes('PHP')) return 'bg-violet-400';
  return 'bg-emerald-400';
};

const GitHubArchive: React.FC = () => {
  const { otherGithubProjects, socials } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? otherGithubProjects
      : otherGithubProjects.filter((repo) => repo.category === selectedCategory);

  return (
    <div id="github-projects" className="pt-16 sm:pt-24 pb-8 min-w-0">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pb-6 border-b border-white/10 mb-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <Terminal className="w-4 h-4 text-moonstone" />
              <span className="text-xs font-mono tracking-[0.25em] text-moonstone uppercase">
                Open Source & Engineering
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.15em] text-white uppercase font-poppins">
              OTHER GITHUB PROJECTS
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-white/30 tracking-widest uppercase font-mono hidden md:inline-block">
              / REPOSITORIES ({otherGithubProjects.length})
            </span>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-mono font-semibold text-moonstone hover:bg-white hover:text-zinc-950 transition-all duration-300"
            >
              <Github className="w-3.5 h-3.5" />
              @Max-i26
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-6">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? otherGithubProjects.length
                : otherGithubProjects.filter((r) => r.category === category).length;
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-moonstone text-zinc-950 border-moonstone font-bold shadow-[0_0_15px_rgba(224,231,255,0.2)]'
                    : 'bg-white/5 text-white/70 border-white/10 hover:border-moonstone/40 hover:text-white'
                }`}
              >
                {category} <span className="opacity-65 ml-1">({count})</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Repository Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((repo) => (
            <motion.a
              key={repo.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              href={repo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-moonstone/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 min-w-0"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-moonstone/35 to-transparent group-hover:via-moonstone transition-all duration-500" />

              <div>
                {/* Top Row: Icon + Badge / Link */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-moonstone-dim border border-moonstone-border/30 flex items-center justify-center text-moonstone group-hover:scale-105 transition-transform shrink-0">
                    <FolderGit2 className="w-5 h-5" />
                  </div>

                  <div className="flex items-center gap-2 flex-wrap justify-end">
                    {repo.highlight && (
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-moonstone-dim border border-moonstone-border/30 text-moonstone">
                        {repo.highlight}
                      </span>
                    )}
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white/60 group-hover:text-zinc-950 group-hover:bg-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Title & Repo Slug */}
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-moonstone transition-colors font-poppins leading-snug mb-1 break-words">
                  {repo.title}
                </h3>
                <p className="text-[11px] font-mono text-white/40 mb-3 truncate">
                  github.com/Max-i26/{repo.name}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
                  {repo.description}
                </p>
              </div>

              {/* Footer: Stack & Language */}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {repo.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/65"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-white/50">
                  <span className="inline-flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`} />
                    {repo.language}
                  </span>
                  <span className="text-[11px] text-moonstone/80 group-hover:text-moonstone inline-flex items-center gap-1">
                    <Github className="w-3 h-3" />
                    Code
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default GitHubArchive;
