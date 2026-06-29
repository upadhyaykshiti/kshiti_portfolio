import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>
        <FadeIn>
          <SectionHeader
            eyebrow="Background"
            title="Education & Certifications"
            sub="Academic foundation and professional credentials"
          />
        </FadeIn>

        <div className={styles.grid}>
          {/* Education cards */}
          <div className={styles.eduCol}>
            <FadeIn direction="left" delay={0}>
              <div className={styles.eduCard}>
                <div className={styles.eduIcon}>🛡️</div>
                <h3 className={styles.degree}>Post Graduate — Cyber Security</h3>
                <p className={styles.uni}>IIIT Bangalore · Executive PG in Software Development</p>
                <span className={styles.year}>2022</span>
                <p className={styles.eduDesc}>
                  Specialization in Cyber Security; security-first mindset applied across all projects
                  including JWT, bcrypt, and AWS Cognito integrations.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className={styles.eduCard}>
                <div className={styles.eduIcon}>🎓</div>
                <h3 className={styles.degree}>Bachelor of Science — Computer Science</h3>
                <p className={styles.uni}>Gujarat Technological University</p>
                <span className={styles.year}>2016</span>
                <p className={styles.eduDesc}>
                  Core foundations in algorithms, data structures, databases, and software engineering principles.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Certifications card */}
          <FadeIn direction="right">
            <div className={styles.certCard}>
              <h3 className={styles.certTitle}>Certifications</h3>

              <div className={styles.certItem}>
                <div className={styles.certBadge}>🏅</div>
                <div>
                  <p className={styles.certName}>Agile Scrum Foundation (CP-AS-100)</p>
                  <p className={styles.certOrg}>Scrum Alliance / International Agile Body</p>
                  <p className={styles.certYear}>2020</p>
                  <p className={styles.certDesc}>
                    Applied daily: sprint planning, standups, retrospectives, and backlog grooming
                    across multiple product teams.
                  </p>
                </div>
              </div>

              <div className={styles.certDivider} />

              <div className={styles.certItem}>
                <div className={styles.certBadge}>🔐</div>
                <div>
                  <p className={styles.certName}>Executive PG — Cyber Security Specialization</p>
                  <p className={styles.certOrg}>IIIT Bangalore & upGrad</p>
                  <p className={styles.certYear}>2022</p>
                  <p className={styles.certDesc}>
                    Covers network security, cryptography, secure software design, threat modeling,
                    and compliance frameworks.
                  </p>
                </div>
              </div>

              <div className={styles.methodBox}>
                <span className={styles.methodLabel}>Methodologies: </span>
                Agile · Scrum · REST API design · WCAG 2.1 · CI/CD · RBAC security patterns
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
