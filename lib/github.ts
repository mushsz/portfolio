import { github } from "@/content/github";

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  size: number;
};

// Optional GITHUB_TOKEN (server only) raises the API limit from 60 to 5,000 requests per hour.
const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

async function get<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers,
      next: { revalidate: 3600 },
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

// Real numbers only: if GitHub can't be reached, the section says so instead of showing guesses.
export async function getGitHubSummary() {
  const { username } = github;
  const [user, repos, commits] = await Promise.all([
    get<{ public_repos: number }>(`/users/${username}`),
    get<Repo[]>(`/users/${username}/repos?per_page=100&sort=pushed`),
    github.stats.includes("commits")
      ? get<{ total_count: number }>(`/search/commits?q=author:${username}&per_page=1`)
      : null,
  ]);
  if (!user || !repos) return null;

  // Skip forks, empty repositories and the profile README repository.
  const own = repos.filter((repo) => !repo.fork && repo.size > 0 && repo.name !== username);

  const languageCount = new Map<string, number>();
  for (const repo of own) {
    if (repo.language) languageCount.set(repo.language, (languageCount.get(repo.language) ?? 0) + 1);
  }

  const featured = github.featured
    .map((name) => own.find((repo) => repo.name === name))
    .filter((repo): repo is Repo => Boolean(repo));

  return {
    repositories: user.public_repos,
    stars: own.reduce((total, repo) => total + repo.stargazers_count, 0),
    commits: commits?.total_count ?? null,
    languages: [...languageCount].sort((a, b) => b[1] - a[1]).map(([name]) => name),
    featured,
  };
}
