export type GitHubStat = "repositories" | "languages" | "commits" | "stars";

export const github = {
  username: "mushsz",
  // Live numbers from the GitHub API, refreshed every hour. Add "commits" or "stars" when they help.
  stats: ["repositories", "languages"] as GitHubStat[],
  // Repositories to show as cards, by name, e.g. ["my-repo"]. Empty = no cards.
  featured: [] as string[],
  // Shown under the stats: where the rest of the work lives.
  note: "Most of my current work ships through private merge requests on GitLab, for HOF Hub.",
};
