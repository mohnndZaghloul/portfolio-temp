"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, education, internships, languages } from "@/lib/data";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  GraduationCap,
  Award,
  Globe,
} from "lucide-react";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const contactItems = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: MapPin, label: "Location", value: personalInfo.location },
    {
      icon: GithubIcon,
      label: "GitHub",
      value: "mohnndZaghloul",
      href: personalInfo.github,
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "Mohannd Zaghloul",
      href: personalInfo.linkedin,
    },
  ];

  return (
    <section id="contact" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm tracking-widest uppercase">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4 mb-8">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-300 group">
                    <div className="p-2.5 rounded-lg bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-muted">{item.label}</p>
                      <p className="text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                );

                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      {content}
                    </a>
                  );
                }
                return <div key={item.label}>{content}</div>;
              })}
            </div>

            <h3 className="text-xl font-bold mb-4 mt-10 flex items-center gap-2">
              <GraduationCap size={20} className="text-accent" />
              Education
            </h3>
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="p-4 rounded-xl bg-surface border border-border mb-3"
              >
                <p className="font-semibold text-sm">{edu.degree}</p>
                <p className="text-xs text-muted">{edu.school}</p>
                <p className="text-xs text-muted">{edu.details}</p>
                <p className="text-xs text-accent mt-1">
                  {edu.grade} — {edu.period}
                </p>
                <p className="text-xs text-muted mt-1">{edu.highlight}</p>
              </div>
            ))}

            <h3 className="text-xl font-bold mb-4 mt-8 flex items-center gap-2">
              <Award size={20} className="text-accent" />
              Internships
            </h3>
            {internships.map((intern) => (
              <div
                key={intern.role}
                className="p-4 rounded-xl bg-surface border border-border mb-3"
              >
                <p className="font-semibold text-sm">{intern.role}</p>
                <p className="text-xs text-muted">{intern.organization}</p>
                <p className="text-xs text-accent">{intern.period}</p>
                <p className="text-xs text-muted mt-1">{intern.description}</p>
              </div>
            ))}

            <h3 className="text-xl font-bold mb-4 mt-8 flex items-center gap-2">
              <Globe size={20} className="text-accent" />
              Languages
            </h3>
            <div className="flex gap-3">
              {languages.map((lang) => (
                <div
                  key={lang.language}
                  className="px-4 py-2 rounded-xl bg-surface border border-border"
                >
                  <p className="text-sm font-medium">{lang.language}</p>
                  <p className="text-xs text-muted">{lang.level}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col"
          >
            <h3 className="text-xl font-bold mb-6">Download Resume</h3>

            <div className="p-8 rounded-2xl bg-surface border border-border flex-1 flex flex-col items-center justify-center text-center">
              <div className="p-4 rounded-full bg-accent/10 mb-6">
                <Download size={32} className="text-accent" />
              </div>
              <p className="text-muted text-sm mb-6 max-w-xs">
                Download my full resume to learn more about my experience,
                skills, and projects.
              </p>
              <a
                href="/Mohannd_Zaghloul_Frontend_CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-accent text-background font-semibold hover:bg-accent-hover transition-all duration-300 animate-pulse-glow"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
