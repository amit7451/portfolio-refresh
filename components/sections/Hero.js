import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/siteData";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow">Field journal · {profile.role}</p>
          <h1 className={styles.name}>
            {profile.name.split(" ")[0]}
            <br />
            {profile.name.split(" ").slice(1).join(" ")}
          </h1>
          <p className={styles.tagline}>{profile.tagline}</p>
          <p className={styles.summary}>{profile.summary}</p>

          <div className={styles.actions}>
            <Link href="/contact" className={styles.primaryBtn}>
              Say hello
            </Link>
            <a
              href={profile.resumeFile}
              className={styles.secondaryBtn}
              download
            >
              Download résumé
            </a>
          </div>

          <ul className={styles.socials}>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer noopener">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>Email ↗</a>
            </li>
          </ul>
        </div>

        <div className={styles.imageFrame}>
          <div className={styles.tapeCornerTL} aria-hidden="true" />
          <div className={styles.tapeCornerBR} aria-hidden="true" />
          <Image
            src={profile.heroImage}
            alt="Illustration of Amit sitting on a mountain ridge overlooking a green valley, laptop open"
            width={1717}
            height={916}
            priority
            className={styles.image}
          />
          <p className={styles.caption}>field station, elevation unknown</p>
        </div>
      </div>

      <svg className={styles.hillLine} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 C 220 20, 420 90, 640 45 S 980 10, 1200 55 S 1380 75, 1440 40 V90 H0 Z" />
      </svg>
    </section>
  );
}
