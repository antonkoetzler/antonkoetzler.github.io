import MainScreenBodySection from '@/app/components/modules/main/components/MainScreenBodySection';
import { useTranslation } from 'react-i18next';
import { useEffect, useMemo, useRef, useState } from 'react';

const DEVICON =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const SI = 'https://cdn.simpleicons.org';

const TOPIC_ICONS: Record<string, string> = {
  c: `${DEVICON}/c/c-original.svg`,
  cpp: `${DEVICON}/cplusplus/cplusplus-original.svg`,
  csharp: `${DEVICON}/csharp/csharp-original.svg`,
  cmake: `${DEVICON}/cmake/cmake-original.svg`,
  dart: `${DEVICON}/dart/dart-original.svg`,
  docker: `${DEVICON}/docker/docker-original.svg`,
  electron: `${DEVICON}/electron/electron-original.svg`,
  expo: `${SI}/expo/white`,
  flutter: `${DEVICON}/flutter/flutter-original.svg`,
  javascript: `${DEVICON}/javascript/javascript-original.svg`,
  jupyter: `${DEVICON}/jupyter/jupyter-original.svg`,
  kotlin: `${DEVICON}/kotlin/kotlin-original.svg`,
  latex: `${SI}/latex/white`,
  lua: `${DEVICON}/lua/lua-original.svg`,
  makefile: `${SI}/cmake/white`,
  markdown: `${SI}/markdown/white`,
  neovim: `${DEVICON}/neovim/neovim-original.svg`,
  neutralinojs: `${SI}/neutralinojs/white`,
  nextjs: `${SI}/nextdotjs/white`,
  php: `${DEVICON}/php/php-original.svg`,
  postgresql: `${DEVICON}/postgresql/postgresql-original.svg`,
  powershell: `${DEVICON}/powershell/powershell-original.svg`,
  prisma: `${SI}/prisma/white`,
  python: `${DEVICON}/python/python-original.svg`,
  ratatui: `${SI}/ratatui/white`,
  react: `${DEVICON}/react/react-original.svg`,
  ruby: `${DEVICON}/ruby/ruby-original.svg`,
  rust: `${SI}/rust/white`,
  shell: `${SI}/gnubash/white`,
  sqlite: `${DEVICON}/sqlite/sqlite-original.svg`,
  supabase: `${DEVICON}/supabase/supabase-original.svg`,
  swift: `${DEVICON}/swift/swift-original.svg`,
  tailwindcss: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
  tauri: `${DEVICON}/tauri/tauri-original.svg`,
  typescript: `${DEVICON}/typescript/typescript-original.svg`,
  vite: `${DEVICON}/vitejs/vitejs-original.svg`,
  wxwidgets: `${SI}/cplusplus/white`,
  xampp: `${SI}/xampp/white`,
  bun: `${DEVICON}/bun/bun-original.svg`,
  i18next: `${SI}/i18next`,
  selenium: `${SI}/selenium`,
  pandas: `${SI}/pandas/white`,
  opencode: `assets/images/opencode.svg`,
};

const PER_PAGE_OPTIONS = [10, 25, 50];

const FORGEJO_REPOS_URL =
  'https://git.myoro.com.br/api/v1/users/antonkoetzler/repos?sort=updated&limit=50';

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
  topics: string[] | null;
}

function MainScreenBodyProjectsSection() {
  const { t } = useTranslation();
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(PER_PAGE_OPTIONS[0]);
  const [perPageOpen, setPerPageOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const perPageRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(FORGEJO_REPOS_URL)
      .then((res) => res.json())
      .then((data: Repo[]) => {
        setRepos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        perPageRef.current &&
        !perPageRef.current.contains(e.target as Node)
      ) {
        setPerPageOpen(false);
      }
      if (
        filterRef.current &&
        !filterRef.current.contains(e.target as Node)
      ) {
        setFilterOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const allTopics = useMemo(() => {
    const topics = new Set<string>();
    repos.forEach((r) => r.topics?.forEach((t) => topics.add(t)));
    return Array.from(topics).sort();
  }, [repos]);

  const filtered = useMemo(() => {
    let result = repos;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description && r.description.toLowerCase().includes(q))
      );
    }
    if (activeFilter) {
      result = result.filter((r) => r.topics?.includes(activeFilter));
    }
    return result;
  }, [repos, search, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice(page * perPage, (page + 1) * perPage);

  useEffect(() => {
    setPage(0);
  }, [search, activeFilter, perPage]);

  return (
    <MainScreenBodySection title={t('projectsTitle')}>
      {loading ? (
        <div className="flex justify-center py-4">
          <div
            role="status"
            className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"
          />
        </div>
      ) : (
        <div className="flex w-full flex-col gap-3">
          <div className="flex w-full flex-row gap-2">
            <input
              type="text"
              id="projects-search"
              name="projects-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('projectsSearchPlaceholder')}
              className="min-w-0 flex-1 rounded-sm border border-primary bg-background px-3 py-2 text-sm outline-none placeholder:opacity-50 focus:ring-1 focus:ring-primary"
            />

            {allTopics.length > 0 && (
              <div className="relative" ref={filterRef}>
                <button
                  onClick={() => setFilterOpen((o) => !o)}
                  className={`flex h-full items-center gap-1 rounded-sm border px-3 py-2 text-sm transition-colors ${
                    activeFilter
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-primary bg-background hover:bg-accent'
                  }`}
                >
                  {activeFilter || t('projectsFilterAll')}
                  <span className="ml-1 text-xs">▼</span>
                </button>
                {filterOpen && (
                  <div className="absolute right-0 z-10 mt-1 max-h-60 w-48 overflow-y-auto rounded-sm border border-primary bg-background shadow-lg">
                    <button
                      onClick={() => {
                        setActiveFilter('');
                        setFilterOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-sm transition-colors hover:bg-accent ${
                        activeFilter === '' ? 'bg-primary text-primary-foreground' : ''
                      }`}
                    >
                      {t('projectsFilterAll')}
                    </button>
                    {allTopics.map((topic) => (
                      <button
                        key={topic}
                        onClick={() => {
                          setActiveFilter(activeFilter === topic ? '' : topic);
                          setFilterOpen(false);
                        }}
                        className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-accent ${
                          activeFilter === topic
                            ? 'bg-primary text-primary-foreground'
                            : ''
                        }`}
                      >
                        {TOPIC_ICONS[topic] && (
                          <img
                            src={TOPIC_ICONS[topic]}
                            alt={topic}
                            width={19}
                            height={19}
                            className="object-contain"
                          />
                        )}
                        {topic}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex w-full flex-col gap-2">
            {paged.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                title={repo.html_url}
                className="flex w-full items-center justify-between gap-3 rounded-sm border border-primary bg-background px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <div className="flex min-w-0 flex-col">
                  <span className="text-[18px] font-medium">{repo.name}</span>
                  {repo.description && (
                    <span className="text-sm opacity-60">
                      {repo.description}
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 flex-row gap-1">
                  {repo.topics
                    ?.filter((t) => TOPIC_ICONS[t])
                    .map((t) => (
                      <img
                        key={t}
                        src={TOPIC_ICONS[t]}
                        alt={t}
                        width={27}
                        height={27}
                        className="object-contain"
                      />
                    ))}
                </div>
              </a>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-[8px]">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="rounded-sm border border-primary bg-background px-3 py-1 transition-colors hover:bg-accent disabled:opacity-30"
                >
                  &lt;
                </button>
                <span>
                  {page + 1} / {totalPages}
                </span>
                <button
                  onClick={() =>
                    setPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                  disabled={page >= totalPages - 1}
                  className="rounded-sm border border-primary bg-background px-3 py-1 transition-colors hover:bg-accent disabled:opacity-30"
                >
                  &gt;
                </button>
              </div>
              <div className="relative" ref={perPageRef}>
                <button
                  onClick={() => setPerPageOpen((o) => !o)}
                  className="rounded-sm border border-primary bg-background px-3 py-1 transition-colors hover:bg-accent"
                >
                  {perPage}
                </button>
                {perPageOpen && (
                  <div className="absolute bottom-full right-0 z-10 mb-1 min-w-full rounded-sm border border-primary bg-background shadow-lg">
                    {PER_PAGE_OPTIONS.map((n) => (
                      <button
                        key={n}
                        onClick={() => {
                          setPerPage(n);
                          setPerPageOpen(false);
                        }}
                        className={`block w-full px-3 py-1 text-center text-sm transition-colors hover:bg-accent ${
                          perPage === n
                            ? 'bg-primary text-primary-foreground'
                            : ''
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </MainScreenBodySection>
  );
}

export default MainScreenBodyProjectsSection;
