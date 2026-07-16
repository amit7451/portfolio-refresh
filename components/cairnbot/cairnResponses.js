/**
 * components/cairnbot/cairnResponses.js
 * ------------------------------------------------------------------
 * Entirely front-end, keyword-matched dummy responses. Swap
 * `answer()` for a real API call (e.g. to your own LLM endpoint) when
 * you're ready — the widget only depends on this one function.
 * ------------------------------------------------------------------
 */
import { profile } from "@/lib/siteData";

const RULES = [
  {
    keywords: ["project", "work", "built", "build"],
    answer:
      "Amit's shipped Rentra (a broker-free rental marketplace) and goCab (real-time cab booking). There are also three case-study slots on the Projects page waiting for write-ups — dummy for now.",
  },
  {
    keywords: ["stack", "tech", "language", "framework"],
    answer:
      "Mostly MERN and Flutter, with Docker, VPS/Nginx ops, and a handful of AWS certifications in the mix.",
  },
  {
    keywords: ["contact", "hire", "email", "reach"],
    answer: `You can reach Amit at ${profile.email} or through the Contact page — there's a form there too (dummy endpoint until it's wired up).`,
  },
  {
    keywords: ["experience", "job", "role", "doordripp"],
    answer:
      "Amit is currently an SDE working close to the CTO role at Doordripp, building role-based dashboards and real-time systems for 1,000+ users.",
  },
  {
    keywords: ["leetcode", "github", "solve", "contribution"],
    answer:
      "Check the Trail Log section — it pulls live GitHub activity (and LeetCode stats, once a real handle is wired in) with a dummy fallback if the APIs are asleep.",
  },
  {
    keywords: ["hello", "hi", "hey"],
    answer: "Hey! I'm a small pile of trail stones with opinions about this portfolio. Ask me about projects, stack, or how to say hi to Amit.",
  },
];

const FALLBACK =
  "I'm just a dummy cairn for now — a few canned answers about projects, stack, experience and contact info. A real assistant can slot in here later.";

export function answer(rawQuestion) {
  const q = rawQuestion.toLowerCase();
  const match = RULES.find((rule) => rule.keywords.some((k) => q.includes(k)));
  return match ? match.answer : FALLBACK;
}

export const starterPrompts = [
  "What has Amit built?",
  "What's the tech stack?",
  "How do I get in touch?",
];
