"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo, stats } from "@/lib/data";
import { Code2, Briefcase, Users, Smartphone } from "lucide-react";

const statIcons = [Briefcase, Code2, Users, Smartphone];

function Counter({ value, label, index }: { value: string; label: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericVal = parseInt(value);
  const Icon = statIcons[index % statIcons.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex flex-col items-center p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-300 group"
    >
      <Icon size={24} className="text-accent mb-3 group-hover:scale-110 transition-transform" />
      <span className="text-3xl font-bold text-accent mb-1">{value}</span>
      <span className="text-sm text-muted">{label}</span>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm tracking-widest uppercase">About Me</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Who <span className="text-accent">I Am</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative flex justify-center items-center">
              <div className="absolute w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
              <div className="relative">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-accent via-accent/50 to-accent/5 p-[3px] animate-pulse-glow">
                  <div className="w-full h-full rounded-full bg-background overflow-hidden">
                    <Image
                      src="/profile.jpg"
                      alt={personalInfo.name}
                      width={256}
                      height={256}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/40">
                  <div className="text-center">
                    <span className="text-background font-bold text-xl block leading-none">5+</span>
                    <span className="text-background/70 text-[7px] uppercase tracking-widest">Years</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              Frontend Engineer & Full Stack Developer
            </h3>
            <p className="text-muted leading-relaxed mb-6">
              {personalInfo.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs">
                React.js / Next.js
              </span>
              <span className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs">
                Node.js / Express
              </span>
              <span className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs">
                TypeScript
              </span>
              <span className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs">
                React Native
              </span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Counter key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
