/**
 * lib/leetcode.js
 * ------------------------------------------------------------------
 * LeetCode has no official public API. This calls a configurable
 * community stats endpoint and falls back to clearly-labeled dummy
 * numbers if it's unreachable, rate-limited, or the username is the
 * placeholder one. Swap NEXT_PUBLIC_LEETCODE_STATS_API for your own
 * proxy whenever you want something you control.
 * ------------------------------------------------------------------
 */

const STATS_API =
  process.env.NEXT_PUBLIC_LEETCODE_STATS_API ||
  "https://leetcode-stats-api.herokuapp.com";

const DUMMY_STATS = {
  isDummy: true,
  totalSolved: 148, // dummy
  totalQuestions: 3200, // dummy
  easySolved: 78, // dummy
  mediumSolved: 61, // dummy
  hardSolved: 9, // dummy
  ranking: 412873, // dummy
};

export async function fetchLeetcodeStats(username) {
  if (!username || username === "dummy_leetcode_handle") {
    return DUMMY_STATS;
  }

  try {
    const res = await fetch(`${STATS_API}/${username}`);
    if (!res.ok) throw new Error(`LeetCode stats fetch failed: ${res.status}`);
    const data = await res.json();
    if (data.status === "error") throw new Error("LeetCode user not found");
    return {
      isDummy: false,
      totalSolved: data.totalSolved ?? 0,
      totalQuestions: data.totalQuestions ?? 0,
      easySolved: data.easySolved ?? 0,
      mediumSolved: data.mediumSolved ?? 0,
      hardSolved: data.hardSolved ?? 0,
      ranking: data.ranking ?? null,
    };
  } catch (err) {
    return DUMMY_STATS;
  }
}
