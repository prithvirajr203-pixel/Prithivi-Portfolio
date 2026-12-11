
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  ScanEye,
  Scan,
  ChartNoAxesCombined,
  Workflow,
  Plug,
  Hand,
  Layers,
} from "lucide-react";

import { skillGroups } from "../data/skills";

// Brand logo names
const brandIcons = {
  n8n: "n8n",
  Python: "python",
  JavaScript: "javascript",
  FastAPI: "fastapi",
  Flask: "flask",
  "Node.js": "nodedotjs",
  JSON: "json",
  YOLOv8: "ultralytics",
  OpenCV: "opencv",
  MediaPipe: "google",
  MongoDB: "mongodb",
  "MongoDB Atlas": "mongodb",
  Git: "git",
  GitHub: "github",
  AWS: "amazonaws",
  "Microsoft Azure": "microsoftazure",
  "VS Code": "visualstudiocode",
  PyCharm: "pycharm",
  Vercel: "vercel",
  Netlify: "netlify",
};

// Individual logo colours
const brandColors = {
  n8n: "EA4B71",
  Python: "3776AB",
  JavaScript: "F7DF1E",
  FastAPI: "009688",
  Flask: "FFFFFF",
  "Node.js": "5FA04E",
  JSON: "FFFFFF",
  YOLOv8: "00FFFF",
  OpenCV: "5C3EE8",
  MediaPipe: "00A6ED",
  MongoDB: "47A248",
  "MongoDB Atlas": "47A248",
  Git: "F05032",
  GitHub: "FFFFFF",
  AWS: "FF9900",
  "Microsoft Azure": "0078D4",
  "VS Code": "007ACC",
  PyCharm: "21D789",
  Vercel: "FFFFFF",
  Netlify: "32E6E2",
};

// Custom icons for AI and technical skills
const specialIcons = {
  "Machine Learning": {
    Icon: BrainCircuit,
    color: "#F59E0B",
  },
  "Computer Vision": {
    Icon: ScanEye,
    color: "#06B6D4",
  },
  "Object Detection": {
    Icon: Scan,
    color: "#F97316",
  },
  "Model Evaluation": {
    Icon: ChartNoAxesCombined,
    color: "#A78BFA",
  },
  "AI Orchestration": {
    Icon: Workflow,
    color: "#F472B6",
  },
  "Tool Integration": {
    Icon: Plug,
    color: "#38BDF8",
  },
  "Gesture Recognition": {
    Icon: Hand,
    color: "#A3E635",
  },
  "Workflow Automation": {
    Icon: Layers,
    color: "#C084FC",
  },
};

// Fallback icons
const fallbackIcons = {
  "Agentic AI": "🤖",
  "AI Agents": "⚡",
  "Generative AI": "✨",
  "LLM Applications": "🧠",
  "Prompt Engineering": "💬",
  "AI Automation": "⚙️",
  Webhooks: "🔗",
  "REST APIs": "🌐",
  "HTTP Requests": "📡",
  "API Integration": "🔌",
  "Workflow Orchestration": "🔄",
};

function SkillIcon({ skill }) {
  // Custom Lucide icons
  const special = specialIcons[skill];

  if (special) {
    const { Icon, color } = special;

    return (
      <Icon
        size={27}
        strokeWidth={2}
        color={color}
        className="shrink-0"
      />
    );
  }

  // Coloured brand logos
  const iconName = brandIcons[skill];

  if (iconName) {
    const color = brandColors[skill] || "FFFFFF";

    return (
      <img
        src={`https://cdn.simpleicons.org/${iconName}/${color}`}
        alt={`${skill} logo`}
        width="27"
        height="27"
        loading="lazy"
        className="h-[27px] w-[27px] shrink-0 object-contain"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
    );
  }

  // Fallback for other skills
  return (
    <span className="flex h-[27px] w-[27px] shrink-0 items-center justify-center text-xl">
      {fallbackIcons[skill] || "✦"}
    </span>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Safety check for skillGroups
  const safeSkillGroups = Array.isArray(skillGroups)
    ? skillGroups
    : [];

  const categories = [
    "All",
    ...safeSkillGroups.map((group) => group.title),
  ];

  const visibleGroups =
    activeCategory === "All"
      ? safeSkillGroups
      : safeSkillGroups.filter(
          (group) => group.title === activeCategory
        );

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080808] px-5 py-24 text-white md:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Skills &{" "}
            <span className="text-amber-400">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Technologies, tools and frameworks I use to build
            intelligent applications and automation solutions.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-white/10 bg-white/[0.04] text-gray-300 hover:border-amber-400/60 hover:text-amber-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleGroups.map((group, index) => {
            // Safety check: your skills.js uses "items"
            const items = Array.isArray(group.items)
              ? group.items
              : [];

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="rounded-2xl border border-white/10 bg-[#111111] p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:border-amber-400/40"
              >
                {/* Category Title */}
                <div className="mb-5 flex items-center gap-3">
                  <div className="h-8 w-1 rounded-full bg-amber-400" />

                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                {/* Exactly Three Skills Per Row */}
                <div className="grid grid-cols-3 gap-2.5">
                  {items.map((skill) => (
                    <div
                      key={skill}
                      className="flex min-w-0 w-full flex-col items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.035] px-2 py-3 text-center transition-all duration-300 hover:border-amber-400/40 hover:bg-amber-400/[0.06]"
                    >
                      <SkillIcon skill={skill} />

                      <span className="w-full break-words text-xs leading-tight text-gray-300">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
