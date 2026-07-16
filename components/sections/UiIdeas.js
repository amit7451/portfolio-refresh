import Link from "next/link";
import { uiIdeas } from "@/lib/siteData";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./UiIdeas.module.css";

export default function UiIdeas({ showAllLink = true }) {
  return (
    <section id="ui-ideas" className="container">
      <SectionHeading
        eyebrow="Field guide · 06"
        title="UI ideas board"
        lede="A pinboard for hero and landing-page inspiration. Drop screenshots here for feedback before they become real pages."
      />

      <div className={styles.board}>
        {uiIdeas.map((idea) => (
          <IdeaTile key={idea.id} idea={idea} />
        ))}
        <UploadTile />
      </div>

      {showAllLink && (
        <p className={styles.viewAll}>
          <Link href="/ui-ideas">Open the full pinboard →</Link>
        </p>
      )}
    </section>
  );
}

function IdeaTile({ idea }) {
  return (
    <div className={styles.tile}>
      <div className={styles.tileThumb} data-empty={!idea.image}>
        {idea.image ? null : <span>No image yet</span>}
      </div>
      <p className={styles.tileTitle}>{idea.title}</p>
      <p className={styles.tileNote}>{idea.note}</p>
      <ul className={styles.tileTags}>
        {idea.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

function UploadTile() {
  return (
    <label className={styles.uploadTile}>
      <input type="file" accept="image/*" className="visually-hidden" disabled />
      <span className={styles.uploadIcon} aria-hidden="true">
        +
      </span>
      <span>Upload a hero UI screenshot</span>
      <span className={styles.uploadDummy}>dummy control — not wired up yet</span>
    </label>
  );
}
