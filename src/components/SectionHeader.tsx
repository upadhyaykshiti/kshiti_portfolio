import styles from './SectionHeader.module.css';

interface Props {
  eyebrow: string;
  title: string;
  sub?: string;
}

export default function SectionHeader({ eyebrow, title, sub }: Props) {
  return (
    <div className={styles.header}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  );
}
