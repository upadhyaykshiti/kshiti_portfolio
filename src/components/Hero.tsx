'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import styles from './Hero.module.css';

const stats = [
  { num: '4+', label: 'Years XP' },
  { num: '6+', label: 'Projects' },
  { num: '40%', label: 'Perf boost' },
  { num: '99.9%', label: 'Uptime' },
];

const tags = ['React', 'Next.js', 'Node.js', 'Python', 'AWS', 'TypeScript'];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.inner}>

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className={styles.badge}>
              <span className={styles.dot} />
              Available for opportunities
            </div>

            <h1 className={styles.title}>
              Kshiti<br />
              <span className={styles.gradient}>Upadhyay</span>
            </h1>

            <p className={styles.role}>
              <TypeAnimation
                sequence={[
                  'Full Stack Developer', 2000,
                  'React / Next.js Expert', 2000,
                  'Node.js & Python Dev', 2000,
                  'AWS Cloud Engineer', 2000,
                  'Mobile App Builder', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{ color: 'var(--accent3)' }}
              />
            </p>

            <p className={styles.desc}>
              4+ years building scalable web &amp; mobile applications with React, Next.js,
              React Native, Node.js, Python, and AWS. Expert in AI-enabled platforms,
              REST APIs, and cloud automation.
            </p>

            <div className={styles.btns}>
              <a href="#projects" className={styles.btnPrimary}>View Projects</a>
              <a href="#contact" className={styles.btnGhost}>Get In Touch</a>
            </div>
          </motion.div>

          {/* Right — 3D Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <div className={styles.card}>
              <div className={styles.avatar}>KU</div>
              <div className={styles.cardName}>Kshiti Upadhyay</div>
              <div className={styles.cardRole}>Full Stack Developer · Surat, India</div>
              <div className={styles.statsGrid}>
                {stats.map((s) => (
                  <div key={s.label} className={styles.stat}>
                    <div className={styles.statNum}>{s.num}</div>
                    <div className={styles.statLabel}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div className={styles.tagRow}>
                {tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
