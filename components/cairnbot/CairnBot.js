import { useEffect, useRef, useState } from "react";
import { answer, starterPrompts } from "./cairnResponses";
import styles from "./CairnBot.module.css";

const GREETING = {
  from: "bot",
  text: "Hi, I'm Cairn — a little stack of trail stones. Ask me something about this site, or tap a prompt below.",
};

export default function CairnBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [draft, setDraft] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  function send(text) {
    const value = text.trim();
    if (!value) return;
    const botReply = answer(value);
    setMessages((prev) => [
      ...prev,
      { from: "user", text: value },
      { from: "bot", text: botReply },
    ]);
    setDraft("");
  }

  return (
    <div className={styles.wrap}>
      {open && (
        <section className={styles.panel} role="dialog" aria-label="Chat with Cairn">
          <header className={styles.panelHead}>
            <div className={styles.panelHeadTitle}>
              <CairnGlyph size={22} />
              <span>Cairn</span>
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </header>

          <ul className={styles.messages} ref={listRef}>
            {messages.map((m, i) => (
              <li
                key={i}
                className={styles.message}
                data-from={m.from}
              >
                {m.text}
              </li>
            ))}
          </ul>

          <div className={styles.prompts}>
            {starterPrompts.map((p) => (
              <button key={p} type="button" onClick={() => send(p)} className={styles.promptChip}>
                {p}
              </button>
            ))}
          </div>

          <form
            className={styles.composer}
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask Cairn something…"
              aria-label="Message"
            />
            <button type="submit" aria-label="Send message">
              ↵
            </button>
          </form>
          <p className={styles.disclaimer}>Dummy responses — no live model wired in yet.</p>
        </section>
      )}

      <button
        type="button"
        className={styles.fab}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close chat with Cairn" : "Open chat with Cairn"}
      >
        <CairnGlyph size={34} bounce />
      </button>
    </div>
  );
}

function CairnGlyph({ size = 30, bounce = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 72"
      className={bounce ? styles.glyphBounce : undefined}
      aria-hidden="true"
    >
      <ellipse cx="32" cy="58" rx="22" ry="9" fill="var(--lichen)" />
      <ellipse cx="32" cy="41" rx="16" ry="7.5" fill="var(--clay)" />
      <ellipse cx="32" cy="26" rx="10.5" ry="6.5" fill="var(--moss)" />
      <circle cx="28.5" cy="25.5" r="1.6" fill="var(--canvas-raised)" />
      <circle cx="35.5" cy="25.5" r="1.6" fill="var(--canvas-raised)" />
    </svg>
  );
}
