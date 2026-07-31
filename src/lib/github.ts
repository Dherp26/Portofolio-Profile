export type GithubRepo = {
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
};

export async function getLatestRepos(
  username: string,
  limit = 6
): Promise<GithubRepo[] | null> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=${limit}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (!Array.isArray(data)) return null;

    return data
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        name: repo.name as string,
        htmlUrl: repo.html_url as string,
        description: repo.description as string | null,
        language: repo.language as string | null,
        stars: repo.stargazers_count as number,
        updatedAt: repo.updated_at as string,
      }));
  } catch {
    return null;
  }
}
