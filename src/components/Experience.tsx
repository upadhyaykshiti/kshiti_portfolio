import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import styles from './Experience.module.css';

const JOBS = [
  {
    company: 'Kiotel Hospitality Pvt Ltd',
    role: 'Full Stack Developer',
    date: 'Jul 2024 – Present',
    bullets: [
      'Developed React/Next.js frontend for hotel listings, room availability tracking, and helpdesk ticketing system',
      'Engineered Python (Flask/FastAPI) backend with MySQL — booking APIs, user management, and optimized query caching',
      'Built Admin Dashboard with RBAC, analytics (Chart.js / Recharts), and automation tools',
      'Implemented CI/CD pipelines with GitHub Actions and Docker for smooth deployment',
      'Boosted website performance by 40% via image optimization, lazy loading, and SSR in Next.js',
      'Integrated Twilio and SendGrid for booking confirmation and onboarding SMS/email notifications',
      'Collaborated under Agile/Scrum: sprint planning, code reviews, and continuous integration',
    ],
  },
  {
    company: 'DotsNKeys',
    role: 'Associate Full Stack Developer',
    date: 'Nov 2021 – Jun 2024',
    bullets: [
      'Designed and optimized database schemas in MySQL and SQL Server',
      'Built frontend features with JavaScript, jQuery, Ajax, React, Next.js, and TypeScript',
      'Developed backend services in Python, Node.js, ASP.NET, and C#; integrated REST APIs',
      'Built Canadian Senior Citizen Healthcare Management System for nursing home workflows',
      'Created e-commerce billing system for textile company using React/Next.js, Node.js, and MySQL',
      'Deployed and maintained applications on AWS cloud; conducted unit testing and debugging',
    ],
  },
  {
    company: 'Casepoint Pvt Ltd',
    role: 'Client Support Analyst',
    date: 'Oct 2019 – Oct 2021',
    bullets: [
      'Performed system testing and implemented updates to enhance performance',
      'Developed a multi-file-type processing system with automated two-step wizard workflows',
      'Managed OCR, deduplication, exception file handling, and native processing pipelines',
    ],
  },
  {
    company: 'Atul Desai Associates',
    role: 'Computer Assistant',
    date: 'Aug 2016 – Sep 2019',
    bullets: [
      'Resolved technical issues, performed SQL tasks, and maintained system security',
      'Handled e-filing of GST returns and Income Tax returns',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <FadeIn>
          <SectionHeader
            eyebrow="Career Journey"
            title="Work Experience"
            sub="Building production systems across industries since 2016"
          />
        </FadeIn>
        <div className={styles.timeline}>
          {JOBS.map((job, i) => (
            <FadeIn key={job.company} delay={i * 0.1}>
              <div className={styles.item}>
                <div className={styles.dot} />
                <div className={styles.card}>
                  <div className={styles.header}>
                    <span className={styles.company}>{job.company}</span>
                    <span className={styles.date}>{job.date}</span>
                  </div>
                  <p className={styles.role}>{job.role}</p>
                  <ul className={styles.list}>
                    {job.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
