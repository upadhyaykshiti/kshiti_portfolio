import styles from './TechMarquee.module.css';

const TECHS = [
  { name: 'React.js', color: '#61dafb' }, { name: 'Next.js', color: '#ffffff' },
  { name: 'TypeScript', color: '#3178c6' }, { name: 'Node.js', color: '#68a063' },
  { name: 'Python', color: '#3572A5' }, { name: 'Flask', color: '#06b6d4' },
  { name: 'FastAPI', color: '#009688' }, { name: 'AWS EC2', color: '#ff9900' },
  { name: 'AWS S3', color: '#ff9900' }, { name: 'DynamoDB', color: '#4053d3' },
  { name: 'MySQL', color: '#00758f' }, { name: 'PostgreSQL', color: '#336791' },
  { name: 'MongoDB', color: '#47a248' }, { name: 'Docker', color: '#2496ed' },
  { name: 'GitHub Actions', color: '#2088ff' }, { name: 'React Native', color: '#61dafb' },
  { name: 'Supabase', color: '#3ecf8e' }, { name: 'JWT', color: '#d63aff' },
  { name: 'C# / ASP.NET', color: '#9b4f96' }, { name: 'OpenAI API', color: '#74aa9c' },
  { name: 'Playwright', color: '#2ead33' }, { name: 'Twilio', color: '#f22f46' },
  { name: 'SendGrid', color: '#1a82e2' },
];

export default function TechMarquee() {
  const doubled = [...TECHS, ...TECHS];
  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {doubled.map((t, i) => (
          <div key={i} className={styles.item}>
            <span className={styles.dot} style={{ background: t.color }} />
            {t.name}
          </div>
        ))}
      </div>
    </div>
  );
}
