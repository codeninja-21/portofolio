'use client';

import { useState } from 'react';
import { works } from '@/data/works';
import WorkCard from '@/components/WorkCard';
import styles from './works.module.css';

export default function WorksPage() {
  const [selectedWork, setSelectedWork] = useState(null);

  const handleWorkClick = (work) => {
    setSelectedWork(work);
  };

  return (
    <div className={`container ${styles.page}`}>
      <h1 className="section-title">My Projects</h1>
      
      {/* Module 2: Conditional Rendering */}
      {selectedWork && (
        <div className={styles.selectedContainer}>
          <div className={styles.selectedHeader}>
            <h2 className={styles.selectedTitle}>Selected Project: {selectedWork.title}</h2>
            <button 
              onClick={() => setSelectedWork(null)}
              className={styles.closeBtn}
              aria-label="Close details"
            >
              &times;
            </button>
          </div>
          <p className={styles.selectedDesc}>{selectedWork.description}</p>
          <div className={styles.toolsContainer}>
            {selectedWork.tools.map((tool, index) => (
              <span key={index} className={styles.toolTag}>
                {tool}
              </span>
            ))}
          </div>
          <p className={styles.tip}>
            Tip: Click &quot;View Details&quot; on the card to see the full dedicated page (Module 5).
          </p>
        </div>
      )}

      <div className={styles.grid}>
        {works.map((work) => (
          <WorkCard 
            key={work.id} 
            work={work} 
            onClick={handleWorkClick}
          />
        ))}
      </div>
    </div>
  );
}
