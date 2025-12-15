import { skills } from '@/data/skills';
import styles from './SkillList.module.css';

export default function SkillList() {
  return (
    <section className={styles.skillSection}>
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className={styles.grid}>
          {skills.map((skill) => (
            <div key={skill.id} className={styles.card}>
              <span className={styles.icon}>{skill.icon}</span>
              <h3 className={styles.name}>{skill.name}</h3>
              <span className={styles.level}>{skill.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
