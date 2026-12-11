import { motion } from "framer-motion";
import SocialLinks from "./SocialLinks.jsx";

// TODO: Replace with your real contact email.
const EMAIL = "prithvirajr203@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-line py-24">
      <div className="section-max container-px text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="mb-5 font-display text-4xl font-bold leading-tight tracking-tight text-offwhite md:text-5xl">
            Let's build something that <span className="text-amber-400">acts.</span>
          </h2>
          <p className="text-silver text-base md:text-lg mb-10">
            Open to opportunities in Agentic AI, AI/ML, Generative AI, AI
            Automation and freelance development.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full bg-amber-400 px-7 py-3 text-sm font-medium tracking-wide text-black transition-all duration-300 hover:bg-[#F5C542] hover:shadow-lg hover:shadow-black/20"
            >
              {EMAIL}
            </a>
            <a
              href="/resume/R.Prithiviraj%20Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/10 bg-[#111111] px-7 py-3 text-sm tracking-wide text-gray-300 transition-colors duration-300 hover:border-amber-400 hover:text-amber-400"
            >
              Resume
            </a>
          </div>

          <SocialLinks className="justify-center" />
        </motion.div>
      </div>
    </section>
  );
}
