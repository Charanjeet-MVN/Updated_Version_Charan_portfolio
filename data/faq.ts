export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_HEADER = {
  eyebrow: "// TECHNICAL FAQ",
  title: "Questions Recruiters Ask",
  subtitle:
    "Clear, factual answers grounded directly in my engineering work and current focus.",
} as const;

export const TECHNICAL_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "interests",
    question: "What areas of AI and software engineering interest me?",
    answer:
      "My core interests sit at the intersection of applied machine learning, voice intelligence and conversational agents, cognitive assessment systems, and full-stack software engineering with Next.js, FastAPI, and PostgreSQL.",
  },
  {
    id: "mentiscope",
    question: "What was my contribution to MentiScope?",
    answer:
      "As an AI Intern for MentiScope at the NIRMAAN Pre-Incubator, IIT Madras (2026 – Present), I develop Python-based cognitive and psychometric assessment modules, engineer programmatic stimulus-generation workflows, build FastAPI REST endpoints (/api/start, /api/answer, /api/finish, /api/result/{session_id}), and integrate workflows across React and PostgreSQL.",
  },
  {
    id: "peter",
    question: "How does PETER coordinate multiple AI providers?",
    answer:
      "PETER is a turn-based voice intelligence MVP that separates speech recognition (Sarvam Saaras v3), conversational reasoning (Google Gemini), and voice synthesis (Sarvam Bulbul v3) behind a Python/FastAPI backend with PyAV audio chunking and Next.js frontend.",
  },
  {
    id: "technologies",
    question: "Which technologies do I use most?",
    answer:
      "I primarily build with Python, TypeScript, FastAPI, Next.js, React, PostgreSQL/Supabase, Scikit-learn, PyTorch, TensorFlow/Keras, NumPy, Pandas, and Matplotlib across AI/ML and full-stack projects.",
  },
  {
    id: "opportunities",
    question: "What kind of engineering opportunities am I targeting?",
    answer:
      "I am targeting AI/ML Engineering, Applied AI, and Software / Full-Stack Engineering internships and research-oriented engineering collaborations where I can turn technical ideas into working systems.",
  },
  {
    id: "in-development",
    question: "Which projects are currently ongoing or in development?",
    answer:
      "MentiScope is an ongoing AI internship contribution at NIRMAAN, IIT Madras; Battery Degradation Analytics is in development exploring Scikit-learn degradation and RUL modeling; and SRM Opportunity Intelligence Platform V2 is undergoing refinement beyond its core 9-table/RLS build.",
  },
] as const;
