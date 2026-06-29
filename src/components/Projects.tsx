import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import styles from './Projects.module.css';

const PROJECTS = [
  {
    icon: '🏨',
    badge: 'Production',
    name: 'Canadian Hotel Reception System',
    desc: 'End-to-end hotel management platform covering customers, owners, agents, and admins. Features hotel listings, booking management, complaint resolution, real-time WebSocket notifications, JWT-based multi-role auth, and S3 document storage — achieving ~99.9% uptime.',
    tech: ['React/Next.js', 'Python Flask', 'MySQL', 'WebSockets', 'AWS S3', 'JWT'],
  },
  {
    icon: '🎓',
    badge: 'AI-Powered',
    name: 'Student Self-Learning Platform',
    desc: 'AI-enabled e-learning platform with OpenAI-generated MCQs and auto-grading. Student and admin dashboards with RBAC, course recommendation engine using AI insights, AWS SES email automation, and WCAG 2.1 accessibility compliance.',
    tech: ['React/Next.js', 'Node.js', 'OpenAI API', 'DynamoDB', 'AWS Cognito', 'AWS SES'],
  },
  {
    icon: '📱',
    badge: 'MVP',
    name: 'Hotel Mobile App MVP',
    desc: 'Cross-platform mobile app replicating the full hotel web platform feature set. Built with Expo and Supabase for authentication, booking workflows, and real-time data synchronization across iOS and Android.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
  },
  {
    icon: '📅',
    badge: 'NLP',
    name: 'Scheduled Web App (MVP)',
    desc: 'Productivity scheduler that classifies natural text into Events, Dates, Travel, Goals, and more. Uses dateparser, geolocation detection, keyword-based NLP, per-user data storage, and Gunicorn deployment with Makefile automation.',
    tech: ['Python', 'NLP', 'Flask', 'Gunicorn', 'REST API'],
  },
  {
    icon: '🤖',
    badge: 'Automation',
    name: 'Government Data Scraping System',
    desc: 'Automated pipelines using Python and Playwright to scrape government portal data on a cron schedule. Extracted patent information stored in AWS RDS with validation, monitoring, and client-facing dashboard visualization.',
    tech: ['Python', 'Playwright', 'AWS RDS', 'Cron Jobs'],
  },
  {
    icon: '🏥',
    badge: 'Healthcare',
    name: 'Senior Citizen Healthcare System',
    desc: 'Healthcare management system for Canadian senior citizens in nursing homes. Enables secure communication between pharmacies, healthcare providers, and caregivers with compliance-first data handling and role separation.',
    tech: ['React', 'Node.js', 'MySQL', 'AWS'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <FadeIn>
          <SectionHeader
            eyebrow="Portfolio"
            title="Featured Projects"
            sub="Production systems built for real-world impact"
          />
        </FadeIn>
        <div className={styles.grid}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.08}>
              <div className={styles.card}>
                <div className={styles.head}>
                  <span className={styles.icon}>{p.icon}</span>
                  <span className={styles.badge}>{p.badge}</span>
                </div>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.desc}>{p.desc}</p>
                <div className={styles.tech}>
                  {p.tech.map((t) => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
