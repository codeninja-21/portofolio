import Link from 'next/link';
import styles from './WorkCard.module.css';

export default function WorkCard({ work, onClick }) {
  return (
    <div 
      className={styles.card} 
      onClick={() => onClick && onClick(work)} 
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className={styles.imageContainer}>
        <img 
          src={work.image} 
          alt={work.title} 
          className={styles.image}
        />
      </div>
      <div className={styles.meta}>
        <span className={styles.category}>{work.category}</span>
        <span className={styles.year}>{work.year}</span>
      </div>
      <h3 className={styles.title}>{work.title}</h3>
      <p className={styles.description}>{work.description}</p>
      
      <Link 
        href={`/works/${work.id}`} 
        onClick={(e) => e.stopPropagation()} 
        className={styles.link}
      >
        View Details &rarr;
      </Link>
    </div>
  );
}
