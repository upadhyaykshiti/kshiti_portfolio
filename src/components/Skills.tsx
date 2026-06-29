import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import styles from './Skills.module.css';

const SKILLS = [
  {
    icon: '⚛️', name: 'Frontend',
    desc: 'Dynamic, responsive UIs with the modern React ecosystem including SSR, lazy loading, and performance optimization.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Formik/Yup', 'Chart.js', 'Recharts'],
  },
  {
    icon: '⚙️', name: 'Backend',
    desc: 'RESTful APIs, microservices, and server-side logic across Python and Node.js ecosystems with caching strategies.',
    tags: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'ASP.NET', 'C#'],
  },
  {
    icon: '☁️', name: 'Cloud & DevOps',
    desc: 'AWS infrastructure, CI/CD pipelines with GitHub Actions, Docker containerization and scalable deployments.',
    tags: ['EC2', 'S3', 'Lambda', 'RDS', 'DynamoDB', 'Docker', 'GitHub Actions'],
  },
  {
    icon: '🗄️', name: 'Databases',
    desc: 'Relational and NoSQL design, schema optimization, query tuning, and caching for high-performance apps.',
    tags: ['MySQL', 'MS SQL', 'PostgreSQL', 'MongoDB', 'DynamoDB'],
  },
  {
    icon: '📱', name: 'Mobile Development',
    desc: 'Cross-platform mobile apps for iOS and Android with real-time sync, auth flows, and native-feeling UI.',
    tags: ['React Native', 'Expo', 'Supabase', 'TypeScript'],
  },
  {
    icon: '🤖', name: 'AI & Automation',
    desc: 'OpenAI API integration, NLP pipelines, web scraping automation with Playwright, and cron workflows.',
    tags: ['OpenAI API', 'Playwright', 'AWS Cognito', 'NLP', 'dateparser'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <FadeIn>
          <SectionHeader
            eyebrow="Technical Arsenal"
            title="Skills & Expertise"
            sub="Modern technologies for full-stack product development"
          />
        </FadeIn>
        <div className={styles.grid}>
          {SKILLS.map((s, i) => (
            <FadeIn key={s.name} delay={i * 0.08}>
              <div className={styles.card}>
                <div className={styles.icon}>{s.icon}</div>
                <h3 className={styles.name}>{s.name}</h3>
                <p className={styles.desc}>{s.desc}</p>
                <div className={styles.tags}>
                  {s.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
