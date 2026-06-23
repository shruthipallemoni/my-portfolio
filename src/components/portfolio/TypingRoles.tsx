import { useEffect, useState } from "react";

const ROLES = [
  "AI Engineer",
  "LangGraph Developer",
  "RAG Specialist",
  "AI Agent Builder",
  "GenAI Developer",
];

export function TypingRoles() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[i];
    const delay = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next === full) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = full.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((i + 1) % ROLES.length);
        }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return (
    <span className="caret font-mono text-accent">{text}</span>
  );
}
