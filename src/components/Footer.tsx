import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Designed &amp; developed by{' '}
        <span className={styles.name}>Kshiti Upadhyay</span>
        {' '}· Full Stack Developer · Surat, India
      </p>
    </footer>
  );
}
