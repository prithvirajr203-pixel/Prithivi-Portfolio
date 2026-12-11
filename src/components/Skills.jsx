
import { motion } from "framer-motion";
import { skillGroups } from "../data/skills.js";

// Official technology logos from Simple Icons
const brandIcons = {
  "n8n": "n8n",
  "Python": "python",
  "JavaScript": "javascript",
  "FastAPI": "fastapi",
  "Flask": "flask",
  "Node.js": "nodedotjs",
  "JSON": "json",
  "YOLOv8": "ultralytics",
  "OpenCV": "opencv",
  "MediaPipe": "mediapipe",
  "MongoDB": "mongodb",
  "MongoDB Atlas": "mongodb",
  "Git": "git",
  "GitHub": "github",
  "AWS": "amazonaws",
  "Microsoft Azure": "microsoftazure",
  "VS Code": "visualstudiocode",
  "PyCharm": "pycharm",
  "Vercel": "vercel",
  "Netlify": "netlify",
};

// Gold symbols for category headings
const groupIcons = {
  "AI & Agentic AI": "✧",
  "Automation": "ϟ",
  "Programming": "</>",
  "AI / ML": "◈",
  "Database": "◉",
  "Tools / Cloud": "☁",
};

function SkillBadge({ item }) {
  const icon = brandIcons[item];

  return (
    <motion.span
      whileHover={{ y: -3, scale: 1.04 }}
      transition={{ duration: 0.2 }}
      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-xs text-silver transition-all duration-300 hover:border-gold/60 hover:bg-gold/[0.07] hover:text-offwhite hover:shadow-[0_0_15px_rgba(212,175,55,0.10)]"
    >
      <span className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center">
        <span className="absolute text-sm text-gold">✦</span>

        {icon && (
          <img
            src={`https://cdn.simpleicons.org/${icon}`}
            alt=""
            loading="lazy"
            className="relative z-10 h-[18px] w-[18px] object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </span>

      <span>{item}</span>
    </motion.span>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute left-1/2 top-32 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/[0.025] blur-[120px]" />

      <div className="section-max container-px relative z-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-xl"
        >
          <p className="mb-3 text-xs tracking-[0.2em] text-gold">
            SKILLS
          </p>

          <h2 className="font-display text-4xl text-offwhite md:text-5xl">
            Capabilities
          </h2>

          <div className="mt-4 h-[2px] w-16 bg-gold/70" />
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: i * 0.07,
              }}
              whileHover={{
                y: -5,
                borderColor: "rgba(212,175,55,0.45)",
              }}
              className="group relative min-h-[210px] rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:shadow-[0_12px_40px_rgba(212,175,55,0.06)] md:p-7"
            >
              {/* Category heading */}
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/20 bg-gold/[0.06] font-semibold text-gold transition-all duration-300 group-hover:border-gold/50 group-hover:bg-gold/10">
                  {groupIcons[group.title] || "✧"}
                </span>

                <h3 className="font-display text-lg text-gold">
                  {group.title}
                </h3>
              </div>

              {/* Skill badges */}
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <SkillBadge key={item} item={item} />
                ))}
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
