/**
 * lib/github.js
 * ------------------------------------------------------------------
 * Client-side helpers for the "Trail Log" activity widget.
 *
 * GitHub's REST API (api.github.com/users/:user) is public and needs
 * no token for basic profile + repo data, but it has no simple public
 * endpoint for the contribution calendar. For that we call a
 * community wrapper (configurable via env) and fall back to
 * deterministic dummy data if the network call fails or the env var
 * is unset — so the widget always renders something sensible.
 * ------------------------------------------------------------------
 */

const CONTRIB_API =
  process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API ||
  "https://github-contributions-api.jogruber.de/v4";

/** Builds 26 weeks of deterministic-but-organic looking dummy activity. */
function buildDummyCalendar() {
  const weeks = 26;
  const days = [];
  const today = new Date();
  for (let i = weeks * 7 - 1; i >= 0; i -= 1) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    // A gentle pseudo-random wave so the dummy graph doesn't look inert.
    const wave = Math.abs(Math.sin(i * 0.35) * 3 + Math.cos(i * 0.12) * 2);
    const count = Math.max(0, Math.round(wave - 1.4));
    days.push({ date: date.toISOString().slice(0, 10), count });
  }
  return days;
}

export async function fetchGithubProfile(username) {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`GitHub profile fetch failed: ${res.status}`);
    const data = await res.json();
    return {
      isDummy: false,
      publicRepos: data.public_repos ?? 0,
      followers: data.followers ?? 0,
      following: data.following ?? 0,
      avatarUrl: data.avatar_url ?? null,
      profileUrl: data.html_url ?? `https://github.com/${username}`,
    };
  } catch (err) {
    return {
      isDummy: true,
      publicRepos: 12, // dummy
      followers: 8, // dummy
      following: 15, // dummy
      avatarUrl: null,
      profileUrl: `https://github.com/${username}`,
    };
  }
}

export async function fetchGithubContributions(username) {
  try {
    const res = await fetch(`${CONTRIB_API}/${username}`);
    if (!res.ok) throw new Error(`Contributions fetch failed: ${res.status}`);
    const data = await res.json();
    const currentYear = new Date().getFullYear().toString();
    const flat =
      data.contributions?.filter((d) => d.date.startsWith(currentYear)) ??
      data.contributions ??
      [];
    if (!flat.length) throw new Error("Empty contributions payload");
    return { isDummy: false, days: flat.slice(-182) };
  } catch (err) {
    return { isDummy: true, days: buildDummyCalendar() };
  }
}
