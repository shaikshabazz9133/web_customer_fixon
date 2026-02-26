"use client";

import { motion } from "framer-motion";

export default function Loader({
  text,
  size = 64,
}: {
  text?: string;
  size?: number;
}) {
  const ring = size;
  const inner = Math.round(size * 0.7);
  const dot = Math.round(size * 0.12);

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center gap-4 shadow-2xl">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          style={{ width: ring, height: ring }}
          className="rounded-full p-1 bg-gradient-to-r from-fixon-red to-fixon-orange"
        >
          <div
            style={{ width: inner, height: inner }}
            className="rounded-full bg-white flex items-center justify-center"
          >
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              style={{ width: dot, height: dot }}
              className="block rounded-full bg-fixon-red"
            />
          </div>
        </motion.div>
        {text && <div className="text-sm text-gray-700">{text}</div>}
      </div>
    </div>
  );
}
