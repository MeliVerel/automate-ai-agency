"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Achievements() {
  const { t } = useLanguage();

  return (
    <section id="achievements" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-sm font-medium text-orange-400">
            {t.achievements.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            {t.achievements.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            {t.achievements.subtitle}
          </p>
        </motion.div>

        {/* Projects */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {t.achievements.items.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-orange-500/30"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-600" />

              <div className="p-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-orange-400">
                    {project.client}
                  </span>
                  <span className="rounded-full bg-orange-500/10 px-3 py-1 text-sm font-bold text-orange-400">
                    {project.metric}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
