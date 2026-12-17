import { Link } from 'react-router-dom';
import resumePdf from '../../JoshuaCruzado.pdf';
import profilePic from '../../image.png';
import { contactLinks } from '../../data/links';
import type { WorkItem } from '../../data/work';
import WorkList from '../WorkList';

const selectedWork: WorkItem[] = [
  {
    title: 'AI feedback for engineering drawings',
    to: '/thesis',
    meta: 'Honours thesis',
    desc: 'Automated assessment of engineering drawings using fine-tuned language models.',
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
    title: 'University of New South Wales',
    meta: '2021 –',
    desc: 'Bachelor of Engineering (Honours) in Mechatronics / Bachelor of Computer Science',
  },
];

const skills: { area: string; list: string }[] = [
  { area: 'Languages', list: 'Python, C, TypeScript, JavaScript, Rust' },
  { area: 'Web', list: 'React, Node.js, Express, PostgreSQL' },
  { area: 'Robotics', list: 'ROS, control systems, circuit design, Arduino' },
  { area: 'Tools', list: 'Git, Linux, Docker, MATLAB, CAD' },
];

const Home = () => (
  <div className="site-wrap">
    <header className="hero">
      <img
        className="hero__photo"
        src={profilePic}
        alt="Joshua Cruzado"
        width={112}
        height={112}
        decoding="async"
      />
      <div>
        <h1>Joshua Cruzado</h1>
        <p className="lede">
          Mechatronics engineering and computer science at UNSW. I build software that
          works with physical systems: robotics, autonomy and applied AI.
        </p>
        <div className="link-row">
          <a className="button" href={resumePdf} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
          {contactLinks.map(({ label, href }) => (
            <a key={label} className="text-link" href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>

    <section className="section">
      <h2>About</h2>
      <p>
        I'm studying Mechatronics Engineering and Computer Science at UNSW. Working across both
        means I think about software in terms of the physical systems it drives, and I'm most
        interested in robotics, autonomous systems and AI. My honours thesis uses fine-tuned language models
        to give automated feedback on engineering drawings.
      </p>
    </section>

    <section className="section">
      <h2>Selected work</h2>
      <WorkList items={selectedWork} />
      <Link className="more-link" to="/projects">All projects →</Link>
    </section>

    <section className="section">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(({ area, list }) => (
          <div key={area} className="skills__row">
            <dt>{area}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="section">
      <h2>Education</h2>
      <WorkList items={education} />
    </section>
  </div>
);

export default Home;
