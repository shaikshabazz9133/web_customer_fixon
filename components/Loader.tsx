"use client";

import { motion } from "framer-motion";

export default function Loader({ text }: { text?: string; size?: number }) {
  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center">
      {/* Full-screen blurred overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative flex flex-col items-center gap-6"
      >
        {/* Outer glow ring */}
        <div className="relative w-24 h-24">
          {/* Glow pulse */}
          <motion.div
            animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-fixon-orange/40"
          />

          {/* Spinning gradient ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, #ff4d4d, #ff8c00, #ff4d4d00)",
              borderRadius: "50%",
            }}
          />

          {/* Inner dark circle */}
          <div className="absolute inset-[3px] rounded-full bg-[#1a1a1a] flex items-center justify-center">
            {/* Fixon F logo */}
            <motion.span
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{
                repeat: Infinity,
                duration: 1.4,
                ease: "easeInOut",
              }}
              className="text-2xl font-extrabold text-white select-none"
              style={{
                background: "linear-gradient(135deg, #ff4d4d, #ff8c00)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              F
            </motion.span>
          </div>
        </div>

        {/* Animated dots */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
              transition={{
                repeat: Infinity,
                duration: 0.9,
                delay: i * 0.18,
                ease: "easeInOut",
              }}
              className="block w-2 h-2 rounded-full bg-fixon-orange"
            />
          ))}
        </div>

        {/* Text */}
        {text && (
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="text-sm font-medium text-white/80 tracking-wide"
          >
            {text}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
