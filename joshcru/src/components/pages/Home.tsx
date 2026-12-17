import { Link } from 'react-router-dom';
import resumePdf from '../../JoshuaCruzado.pdf';
// Shown at 112px; the build makes 1x, 2x and 3x WebP copies from the original.
import profilePic from '../../image.png?w=224&format=webp&quality=80&imagetools';
import profileSrcSet from '../../image.png?w=112;224;336&format=webp&quality=80&as=srcset&imagetools';
import { contactLinks } from '../../data/links';
import type { WorkItem } from '../../data/work';
import WorkList from '../WorkList';
import Timeline from '../Timeline';
import { experience, leadership } from '../../data/experience';
import { currently } from '../../data/currently';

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

const Home = () => (
  <div className="site-wrap">
    <header className="hero">
      <img
        className="hero__photo"
        src={profilePic}
        srcSet={profileSrcSet}
        sizes="112px"
        alt="Joshua Cruzado"
        width={112}
        height={112}
        decoding="async"
      />
      <div>
        <h1>Joshua Cruzado</h1>
        <p className="lede">
          Junior Software Developer at Transport for NSW, working on the Opal Travel app.
          UNSW graduate in Robotics and Mechatronics Engineering and Computer Science.
        </p>
        <p className="currently">
          <span className="currently__dot" aria-hidden="true" />
          {currently.map((item) => (
            <span key={item} className="currently__item">{item}</span>
          ))}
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
        I studied Robotics and Mechatronics Engineering alongside Computer Science at UNSW.
        Since then I've worked across web development, Windows automation for Defence clients
        and now the Opal Travel app at Transport for NSW. My honours thesis fine-tuned GPT
        models to give automated feedback on engineering drawings.
      </p>
    </section>

    <section className="section">
      <h2>Experience</h2>
      <Timeline roles={experience} />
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

    <section className="section">
      <h2>Leadership</h2>
      <Timeline roles={leadership} />
    </section>
  </div>
);

export default Home;
