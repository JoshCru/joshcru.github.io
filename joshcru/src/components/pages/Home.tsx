import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import resumePdf from '../../JoshuaCruzado.pdf';
// Shown at up to 184px; the build makes WebP copies from the original for each screen density.
import profilePic from '../../image.png?w=368&format=webp&quality=80&imagetools';
import profileSrcSet from '../../image.png?w=184;368;552&format=webp&quality=80&as=srcset&imagetools';
import { contactLinks } from '../../data/links';
import type { WorkItem } from '../../data/work';
import { experience, leadership } from '../../data/experience';
import { currently } from '../../data/currently';
import { useReveal } from '../../hooks/useReveal';
import WorkList from '../WorkList';
import Timeline from '../Timeline';
import '../../styles/home.css';

const selectedWork: WorkItem[] = [
  {
    title: 'AI feedback for engineering drawings',
    to: '/thesis',
    meta: 'Honours thesis',
    desc: 'Fine-tuning GPT models to give automated feedback on engineering drawings. Awarded a Distinction.',
  },
  {
    title: 'ASX portfolio rebalancer',
    to: '/rebalance-calculator',
    meta: 'Tool',
    desc: 'Works out the trades needed to bring an Australian share portfolio back to its target allocation.',
  },
  {
    title: 'Autonomous robot system',
    meta: 'MTRN3100',
    desc: 'Navigation, object detection and path planning for an autonomous robot.',
  },
];

const education: WorkItem[] = [
  {
    title: 'Bachelor of Engineering (Honours), Robotics and Mechatronics',
    meta: 'Aug 2026',
    desc: 'UNSW. Honours Class 2 Division 1.',
  },
  {
    title: 'Bachelor of Computer Science',
    meta: 'Aug 2026',
    desc: 'UNSW. Distinction.',
  },
];

const skills: { area: string; list: string }[] = [
  { area: 'Languages', list: 'JavaScript, Python, Java, C/C++, C#, SQL, PHP, Rust, PowerShell' },
  { area: 'Web and apps', list: 'React, Node.js, Express, Firebase, WordPress, REST APIs' },
  { area: 'Practices', list: 'Git, Docker, Jira, Agile, automated testing' },
  { area: 'AI and ML', list: 'Fine-tuning GPT models, computer vision, Google Gemini' },
  { area: 'Robotics', list: 'ROS2, path planning, autonomous systems' },
  { area: 'Control', list: 'State-space modelling, MATLAB, Systems Tool Kit' },
  { area: 'Hardware', list: 'Verilog, VHDL' },
  { area: 'CAD', list: 'SolidWorks, AutoCAD, Fusion 360' },
];

const email = contactLinks.find((link) => link.label === 'Email');
const profiles = contactLinks.filter((link) => link.label !== 'Email');

const scrollToExperience = () =>
  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });

const Home = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  return (
    <div className="site-wrap" ref={pageRef}>
      {/* First screen: photo, name, one line about me, and what to do next. */}
      <header className="intro">
        <div className="intro__text">
          <h1>Joshua Cruzado</h1>
          <p className="intro__lede">
            Software developer at Transport for NSW, building the Opal Travel app.
          </p>
          <div className="intro__actions">
            <a className="button" href={resumePdf} target="_blank" rel="noopener noreferrer">
              View resume
            </a>
            {email && (
              <a className="button button--ghost" href={email.href}>
                Get in touch
              </a>
            )}
          </div>
          <div className="intro__links">
            {profiles.map(({ label, href }) => (
              <a key={label} className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
        <img
          className="intro__photo"
          src={profilePic}
          srcSet={profileSrcSet}
          sizes="(max-width: 560px) 112px, 184px"
          alt="Joshua Cruzado"
          width={184}
          height={184}
          decoding="async"
        />
        <button type="button" className="scroll-cue" onClick={scrollToExperience}>
          Scroll
          <span className="scroll-cue__track" aria-hidden="true" />
        </button>
      </header>

      {/* Everything below reveals as it scrolls into view. */}
      <section id="experience" className="home-section reveal">
        <h2>Experience</h2>
        <Timeline roles={experience} />
      </section>

      <section className="home-section reveal">
        <h2>Selected work</h2>
        <WorkList items={selectedWork} />
        <Link className="more-link" to="/projects">All projects →</Link>
      </section>

      <section className="home-section reveal">
        <h2>About</h2>
        <p>
          I studied Robotics and Mechatronics Engineering alongside Computer Science at UNSW.
          Since then I've worked across web development, Windows automation for Defence clients
          and now the Opal Travel app at Transport for NSW. My honours thesis fine-tuned GPT
          models to give automated feedback on engineering drawings.
        </p>
        <p className="currently">
          <span className="currently__dot" aria-hidden="true" />
          {currently.map((item) => (
            <span key={item} className="currently__item">{item}</span>
          ))}
        </p>
      </section>

      <section className="home-section reveal">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(({ area, list }, i) => (
            <div key={area} className="skills__row" style={{ '--i': i } as CSSProperties}>
              <dt>{area}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="home-section reveal">
        <h2>Education</h2>
        <WorkList items={education} />
      </section>

      <section className="home-section reveal">
        <h2>Leadership</h2>
        <Timeline roles={leadership} />
      </section>
    </div>
  );
};

export default Home;
