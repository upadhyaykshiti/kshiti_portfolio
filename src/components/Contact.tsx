import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <FadeIn>
          <SectionHeader eyebrow="Let's Connect" title="Get In Touch" />
        </FadeIn>

        <FadeIn>
          <div className={styles.box}>
            <h3 className={styles.boxTitle}>Open to new opportunities</h3>
            <p className={styles.boxSub}>
              Whether it&apos;s a freelance project, a full-time role, or just a chat about tech —
              feel free to reach out anytime.
            </p>

            <div className={styles.links}>
              <a href="mailto:ukshiti@gmail.com" className={styles.link}>
                <span>✉️</span>
                ukshiti@gmail.com
              </a>
              <a href="tel:+917600028233" className={styles.link}>
                <span>📞</span>
                +91 7600028233
              </a>
              <div className={styles.link}>
                <span>📍</span>
                Surat, Gujarat, India
              </div>
            </div>

            <div className={styles.divider}>
              <span className={styles.dividerLabel}>also find me on</span>
            </div>

            <div className={styles.socialRow}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
                title="GitHub"
              >
                ⌨
              </a>
              <a href="mailto:ukshiti@gmail.com" className={styles.social} title="Email">
                @
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
