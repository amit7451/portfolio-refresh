import { useEffect, useState } from "react";
import { profile } from "@/lib/siteData";
import { fetchGithubProfile, fetchGithubContributions } from "@/lib/github";
import { fetchLeetcodeStats } from "@/lib/leetcode";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./ActivityTrail.module.css";

export default function ActivityTrail() {
  const [github, setGithub] = useState(null);
  const [contributions, setContributions] = useState(null);
  const [leetcode, setLeetcode] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchGithubProfile(profile.githubUsername).then((d) => mounted && setGithub(d));
    fetchGithubContributions(profile.githubUsername).then((d) => mounted && setContributions(d));
    fetchLeetcodeStats(profile.leetcodeUsername).then((d) => mounted && setLeetcode(d));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="activity" className="container">
      <SectionHeading
        eyebrow="Field guide · 05"
        title="Trail log"
        lede="A rough log of daily mileage — commits on GitHub, problems cleared on LeetCode."
      />

      <div className={styles.grid}>
        <div className={styles.panel}>
          <PanelHead title="GitHub" isDummy={github?.isDummy || contributions?.isDummy} />
          <div className={styles.githubStats}>
            <Stat label="Public repos" value={github?.publicRepos} />
            <Stat label="Followers" value={github?.followers} />
            <Stat label="Following" value={github?.following} />
          </div>
          <ContributionGrid days={contributions?.days} />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.panelLink}
          >
            View full profile ↗
          </a>
        </div>

        <div className={styles.panel}>
          <PanelHead title="LeetCode" isDummy={leetcode?.isDummy} />
          <div className={styles.leetStats}>
            <Stat label="Solved" value={leetcode?.totalSolved} />
            <Stat label="Ranking" value={leetcode?.ranking?.toLocaleString?.()} />
          </div>
          <DifficultyBars leetcode={leetcode} />
          <a
            href={`https://leetcode.com/${profile.leetcodeUsername}`}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.panelLink}
          >
            View full profile ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function PanelHead({ title, isDummy }) {
  return (
    <div className={styles.panelHead}>
      <h3 className={styles.panelTitle}>{title}</h3>
      {isDummy && <span className={styles.dummyBadge}>sample data</span>}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>{value ?? "—"}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

function ContributionGrid({ days }) {
  if (!days) {
    return <div className={styles.gridLoading}>Loading trail…</div>;
  }
  return (
    <div className={styles.contribGrid} role="img" aria-label="GitHub contribution history">
      {days.map((d, i) => (
        <span
          key={d.date ?? i}
          className={styles.contribCell}
          data-level={levelFor(d.count)}
          title={`${d.date}: ${d.count} contribution${d.count === 1 ? "" : "s"}`}
        />
      ))}
    </div>
  );
}

function levelFor(count) {
  if (!count) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function DifficultyBars({ leetcode }) {
  if (!leetcode) {
    return <div className={styles.gridLoading}>Loading trail…</div>;
  }
  const bars = [
    { label: "Easy", value: leetcode.easySolved },
    { label: "Medium", value: leetcode.mediumSolved },
    { label: "Hard", value: leetcode.hardSolved },
  ];
  const max = Math.max(...bars.map((b) => b.value), 1);

  return (
    <div className={styles.bars}>
      {bars.map((b) => (
        <div key={b.label} className={styles.barRow}>
          <span className={styles.barLabel}>{b.label}</span>
          <div className={styles.barTrack}>
            <div
              className={styles.barFill}
              data-level={b.label.toLowerCase()}
              style={{ width: `${(b.value / max) * 100}%` }}
            />
          </div>
          <span className={styles.barValue}>{b.value}</span>
        </div>
      ))}
    </div>
  );
}
