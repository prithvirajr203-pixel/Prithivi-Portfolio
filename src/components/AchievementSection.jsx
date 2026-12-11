import { motion } from "framer-motion";
import { achievements } from "../data/achievements.js";

export default function AchievementSection() {
  return (
    <section
      id="achievements"
      className="relative border-t border-line py-24"
    >
      <div className="section-max container-px">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <p className="text-xs tracking-[0.2em] text-gold mb-3">
            ACHIEVEMENTS
          </p>

          <h2 className="font-display text-4xl font-bold tracking-tight text-offwhite md:text-5xl">
            Achievements
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5">
          {achievements.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-[#111111] p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:border-amber-400/50"
            >
              {a.image && (
                <div className="mb-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.035]">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    onError={(e) => {
                      console.error(
                        "Achievement image failed:",
                        a.image
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}

              <h3 className="mb-2 font-display text-2xl text-white">
                {a.title}
              </h3>

              {a.context && (
                <p className="text-sm text-silver">
                  {a.context}
                </p>
              )}

              {a.project && (
                <p className="text-xs text-muted mt-2">
                  {a.project}
                </p>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}