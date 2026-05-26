"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";
import {
  Code2,
  Database,
  Cloud,
  Wrench,
  Smartphone,
  Box,
  Cpu,
  Users,
} from "lucide-react";

const categoryIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  Frontend: Code2,
  "Mobile Development": Smartphone,
  "State Management": Box,
  Backend: Cpu,
  "Databases & ORMs": Database,
  "Cloud & DevOps": Cloud,
  "Soft Skills": Users,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="skills" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm tracking-widest uppercase">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            My <span className="text-accent">Stack</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], catIndex) => {
            const Icon = categoryIcons[category] || Code2;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs rounded-lg bg-background border border-border text-muted hover:border-accent/30 hover:text-accent transition-all duration-200"
                    >
                      {skill}
                    </span>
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
