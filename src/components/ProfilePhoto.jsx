
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import useReducedMotion from "../hooks/useReducedMotion.js";

const PHOTO_SRC = "/images/profile/Photo.jpeg";

export default function ProfilePhoto({
  size = "w-40 h-50 md:w-48 md:h-60",
}) {
  const [exists, setExists] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const handleMove = (e) => {
    if (reduced || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: py * -8,
      y: px * 8,
    });
  };

  const handleLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={reduced ? {} : { y: [0, -10, 0] }}
      transition={
        reduced
          ? {}
          : {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
      style={{ perspective: 1000 }}
      className={`relative mx-auto ${size}`}
    >
      {/* Profile Photo Frame */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 14,
        }}
        className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] shadow-lg shadow-black/20"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {exists ? (
          <img
            src={PHOTO_SRC}
            alt="R. Prithiviraj - Agentic AI Developer"
            onError={() => setExists(false)}
            className="absolute inset-0 block w-full h-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#111111]">
            <svg
              width="46"
              height="46"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gold/70"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="8"
                r="4"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <span className="text-[11px] tracking-[0.2em] text-muted">
              ADD PROFILE PHOTO
            </span>
          </div>
        )}

        {/* Inner Golden Border */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/10"
          aria-hidden="true"
        />
      </motion.div>

      {/* Outer Frame */}
      <div
        className="absolute -inset-3 rounded-[2.5rem] border border-line -z-10"
        aria-hidden="true"
      />

      {/* Golden Glow */}
      <div
        className="absolute -inset-4 -z-20 rounded-[2.5rem] bg-amber-400/[0.04] blur-2xl"
        aria-hidden="true"
      />
    </motion.div>
  );
}
