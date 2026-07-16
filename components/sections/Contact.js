import { useState } from "react";
import { profile } from "@/lib/siteData";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Contact.module.css";

const ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "https://example.com/dummy-contact-endpoint";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const form = new FormData(e.target);
      await fetch(ENDPOINT, {
        method: "POST",
        body: form,
      });
      setStatus("sent");
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="container">
      <SectionHeading
        eyebrow="Field guide · 08"
        title="Leave a note at the trailhead"
        lede="Reach out directly, or use the dummy form below — it isn't wired to a real handler yet."
      />

      <div className={styles.layout}>
        <ul className={styles.directList}>
          <li>
            <span className={styles.directLabel}>Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <span className={styles.directLabel}>Phone</span>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </li>
          <li>
            <span className={styles.directLabel}>GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer noopener">
              {profile.github.replace("https://", "")}
            </a>
          </li>
          <li>
            <span className={styles.directLabel}>LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              {profile.linkedin.replace("https://", "")}
            </a>
          </li>
        </ul>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span>Name</span>
            <input type="text" name="name" required placeholder="Jane Trailblazer" />
          </label>
          <label className={styles.field}>
            <span>Email</span>
            <input type="email" name="email" required placeholder="you@example.com" />
          </label>
          <label className={styles.field}>
            <span>Message</span>
            <textarea name="message" rows={5} required placeholder="What's on the trail ahead?" />
          </label>

          <button type="submit" className={styles.submit} disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {status === "sent" && (
            <p className={styles.note}>
              Dummy endpoint reached — nothing is actually delivered yet.
            </p>
          )}
          {status === "error" && (
            <p className={styles.noteError}>
              Could not reach the dummy endpoint. Wire a real one up in .env.local.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
