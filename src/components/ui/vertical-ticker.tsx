import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";

const items = [
  "Sacred Annadaan Seva in Prayagraj: Honor the Divine During Purushottam Maas (Adhik Maas)",
  "Rebuild the Home of Divine Love: Restore the 1,000-Year-OldRadha Vallabh Temple",
  "Divine Annadaan Seva: Nourishing the Soul of the Char Dham Yatra",
  "Divine Annadaan Seva on Sri Rama Navami 2026 – Serving Devotees in Ayodhya",
  "Sacred Annadaan Seva on Shani Jayanti: Seeking Protection and Grace at the Sangam, Prayagraj",
];

export function VerticalTicker() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
          className="text-primary text-3xl font-heading p-4 sm:text-4xl lg:text-5xl lg:mx-48 block"
        >
          {items[current]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
