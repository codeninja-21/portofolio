'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { works } from '@/data/works';
import styles from './workDetail.module.css';

export default function WorkDetail() {
  const params = useParams();
  const id = params?.id ? parseInt(params.id) : null;
  const work = id ? works.find(w => w.id === id) : null;

  if (!work) {
    return (
      <div className={`container ${styles.notFound}`}>
        <h1>Project Not Found</h1>
        <Link href="/works" className="btn">Back to Works</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link href="/works" className={styles.backLink}>
        &larr; Back to Projects
      </Link>
      
      <div>
        <div className={styles.heroImageContainer}>
          <img 
            src={work.image} 
            alt={work.title} 
            className={styles.heroImage}
          />
        </div>

        <div className={styles.header}>
          <span className={styles.category}>{work.category}</span>
          <span className={styles.year}>{work.year}</span>
        </div>

        <h1 className={styles.title}>{work.title}</h1>
        
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Description</h3>
          <div className={styles.description}>
            <p>{work.description}</p>
            <p style={{ marginTop: '1rem' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Tools Used</h3>
          <div className={styles.toolsList}>
            {work.tools.map((tool, index) => (
              <span key={index} className={styles.tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
