import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={styles.content}>
          <p>
            I specialize in User Interface Design, User Experience Research, Wireframing, and Prototyping.
            My goal is to bridge the gap between user needs and business goals through thoughtful design.
            I am constantly learning new technologies and currently exploring React and Next.js to better understand frontend development.
          </p>
        </div>
      </div>
    </section>
  );
}
