import githubClient from "../api/githubClient.js";
import pool from "../db/connection.js";
import { handleRateLimit } from "../utils/rateLimiter.js";

const QUERY = `
  query($cursor: String) {
    search(query: "stars:>1", type: REPOSITORY, first: 100, after: $cursor) {
      edges {
        cursor
        node {
          ... on Repository {
            nameWithOwner
            stargazerCount
          }
        }
      }
    }
  }
`;

async function crawlRepos() {
  let cursor = null;
  let totalFetched = 0;

  while (totalFetched < 100000) {
    try {
      const response = await githubClient.post("", {
        query: QUERY,
        variables: { cursor },
      });

      const repos = response.data.data.search.edges;
      if (repos.length === 0) break;

      for (const { node, cursor: newCursor } of repos) {
        const [owner, repo] = node.nameWithOwner.split("/");

        await pool.query(
          `INSERT INTO repositories (repo_name, owner_name, stars_count)
           VALUES ($1, $2, $3)
           ON CONFLICT (repo_name) DO UPDATE
           SET stars_count = EXCLUDED.stars_count, last_updated = NOW();`,
          [repo, owner, node.stargazerCount]
        );

        cursor = newCursor;
      }

      totalFetched += repos.length;
      console.log(`✅ Fetched ${totalFetched} repositories so far...`);

    } catch (error) {
      console.error("❌ Error while fetching:", error.message);
      await handleRateLimit(error);
    }
  }

  console.log("🎯 Crawling completed successfully!");
  await pool.end();
}

crawlRepos();
