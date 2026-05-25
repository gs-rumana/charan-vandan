import { motion } from "motion/react";

export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden whitespace-nowrap py-4 bg-primary/10">
      <motion.div
        className="flex gap-16 w-max"
        animate={{ x: "-50%" }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* Duplicate items for seamless loop */}
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center text-primary text-3xl gap-16"
          >
            {item}
            <span className="text-primary/70">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
