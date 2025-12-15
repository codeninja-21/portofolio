import Hero from '@/components/Hero';
import About from '@/components/About';
import SkillList from '@/components/SkillList';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="container">
        <About />
      </div>
      <SkillList />
    </>
  );
}
