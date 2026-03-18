import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, GitFork, Star } from 'lucide-react';

type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
};

const fallbackRepos: GithubRepo[] = [
  {
    id: 1,
    name: 'Alumni-Network',
    html_url: 'https://github.com/tripathi-khushi/Alumni-Network',
    description: 'A full-featured alumni network experience with modern frontend architecture and community features.',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 1,
    updated_at: '2025-12-25T19:19:28Z',
    fork: false
  },
  {
    id: 3,
    name: 'Smart-Study-Planner',
    html_url: 'https://github.com/tripathi-khushi/Smart-Study-Planner',
    description: 'A productivity-focused planner with smart scheduling and progress tracking for students.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-10-12T12:22:20Z',
    fork: false
  },
  {
    id: 4,
    name: 'Life-Style',
    html_url: 'https://github.com/tripathi-khushi/Life-Style',
    description: 'A responsive e-commerce fashion website with promotional sections, category views, and product highlights.',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-04-25T16:50:07Z',
    fork: false
  },
  {
    id: 5,
    name: 'MealMind-AI',
    html_url: 'https://github.com/tripathi-khushi/MealMind-AI',
    description: 'An intelligent meal planning concept with personalized suggestions and nutrition-first user journeys.',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-04-20T16:19:22Z',
    fork: false
  },
  {
    id: 6,
    name: 'Flavoured_Fusion',
    html_url: 'https://github.com/tripathi-khushi/Flavoured_Fusion',
    description: 'A polished food-focused web interface built with modern TypeScript and frontend tooling.',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-02-23T07:34:28Z',
    fork: false
  }
];

const hiddenRepoNames = new Set(['gfg-practice-question', 'alumininet']);

const inferCategory = (language: string | null): string => {
  if (language === 'TypeScript' || language === 'JavaScript') return 'Development';
  if (language === 'HTML' || language === 'CSS') return 'Web Design';
  if (language === 'Java') return 'Problem Solving';
  return 'Projects';
};

const formatRepoName = (name: string): string =>
  name
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const formatDate = (dateIso: string): string => {
  const date = new Date(dateIso);
  return Number.isNaN(date.getTime())
    ? 'Recent'
    : date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [repos, setRepos] = useState<GithubRepo[]>(fallbackRepos);
  const [isSyncing, setIsSyncing] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/tripathi-khushi/repos?per_page=100&sort=updated', {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error('Unable to fetch repositories');
        }

        const data = (await response.json()) as GithubRepo[];
        const curated = data
          .filter((repo) => !repo.fork)
          .filter((repo) => !hiddenRepoNames.has(repo.name.toLowerCase()))
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
          .filter((repo) => repo.description || repo.language)
          .slice(0, 6);

        if (isMounted && curated.length > 0) {
          setRepos(curated);
        }
      } catch {
        // Keep fallback projects if GitHub API is unavailable.
      } finally {
        if (isMounted) {
          setIsSyncing(false);
        }
      }
    };

    fetchRepos();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const projects = useMemo(
    () =>
      repos.map((repo) => ({
        ...repo,
        title: formatRepoName(repo.name),
        tag: inferCategory(repo.language),
        description:
          repo.description ?? 'A practical repository showcasing implementation, structure, and clean engineering decisions.'
      })),
    [repos]
  );

  const categories = useMemo(() => {
    const unique = new Set(projects.map((project) => project.tag));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  useEffect(() => {
    if (!categories.includes(activeFilter)) {
      setActiveFilter('All');
    }
  }, [activeFilter, categories]);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.tag === activeFilter);

  return (
    <section id="projects" className="border-t border-zinc-200 bg-[#f7f7f8] px-6 py-24 text-zinc-900 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as any }}
            className="text-4xl font-black tracking-tight text-black md:text-6xl"
          >
            Featured <span className="text-zinc-500">Works</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-2 overflow-x-auto pb-2 md:pb-0"
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-black text-white'
                    : 'border border-zinc-300 text-zinc-600 hover:border-zinc-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] as any }}
              className="group rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_14px_40px_-24px_rgba(0,0,0,0.45)]"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="rounded-full border border-zinc-300 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500">
                  {project.tag}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {project.language ?? 'Mixed'}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="mb-2 text-2xl font-black tracking-tight text-black transition-colors group-hover:text-zinc-700">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-500">{project.description}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4">
                <div className="flex items-center gap-4 text-xs font-semibold text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5" />
                    {project.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GitFork className="h-3.5 w-3.5" />
                    {project.forks_count}
                  </span>
                  <span>Updated {formatDate(project.updated_at)}</span>
                </div>

                <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-zinc-700 transition-colors hover:text-black"
                >
                  Open
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <a
            href="https://github.com/tripathi-khushi?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-black"
          >
            View More Projects on GitHub
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </a>
          {isSyncing && <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-400">Syncing latest GitHub repositories...</p>}
        </motion.div>
      </div>
    </section>
  );
};
export default Portfolio;
