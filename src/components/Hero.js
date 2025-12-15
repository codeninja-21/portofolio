import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>
          Hi, I&apos;m <span className={styles.highlight}>Nabil</span>
        </h1>
        <p className={styles.subtitle}>
          A UI/UX Designer passionate about crafting intuitive and beautiful digital experiences.
        </p>
        <div className={styles.ctaGroup}>
          <Link href="/works" className="btn">
            View My Work
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
