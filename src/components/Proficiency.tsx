'use client';
import { useInView } from 'react-intersection-observer';
import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import styles from './Proficiency.module.css';

const FRONTEND = [
  { label: 'React.js / Next.js', pct: 95 },
  { label: 'TypeScript', pct: 88 },
  { label: 'React Native / Expo', pct: 80 },
  { label: 'HTML / CSS / Bootstrap', pct: 92 },
  { label: 'jQuery / Ajax', pct: 85 },
];

const BACKEND = [
  { label: 'Node.js / Express.js', pct: 90 },
  { label: 'Python / Flask / FastAPI', pct: 88 },
  { label: 'AWS (EC2, S3, Lambda, RDS)', pct: 82 },
  { label: 'MySQL / PostgreSQL', pct: 87 },
  { label: 'C# / ASP.NET', pct: 78 },
];

function BarGroup({ items, color }: { items: typeof FRONTEND; color: 'blue' | 'teal' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <div ref={ref}>
      {items.map((item) => (
        <div key={item.label} className={styles.item}>
          <div className={styles.labelRow}>
            <span className={styles.label}>{item.label}</span>
            <span className={styles.pct}>{item.pct}%</span>
          </div>
          <div className={styles.barBg}>
            <div
              className={`${styles.bar} ${styles[color]}`}
              style={{ width: inView ? `${item.pct}%` : '0%' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Proficiency() {
  return (
    <section id="proficiency" className={styles.section}>
      <div className={styles.container}>
        <FadeIn>
          <SectionHeader
            eyebrow="Expertise Level"
            title="Technical Proficiency"
            sub="Self-assessed competency across core technologies"
          />
        </FadeIn>
        <div className={styles.grid}>
          <FadeIn direction="left">
            <h3 className={styles.groupTitle}>Frontend &amp; Mobile</h3>
            <BarGroup items={FRONTEND} color="blue" />
          </FadeIn>
          <FadeIn direction="right">
            <h3 className={styles.groupTitle}>Backend, Cloud &amp; Databases</h3>
            <BarGroup items={BACKEND} color="teal" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
