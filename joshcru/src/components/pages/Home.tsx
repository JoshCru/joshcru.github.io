import { Link } from 'react-router-dom';
import resumePdf from '../../JoshuaCruzado.pdf';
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

const Home = () => (
  <div className="site-wrap">
    <h1>Joshua Cruzado</h1>
    <p className="lede">
      Mechatronics engineering and computer science at UNSW. I build software that
      works with physical systems: robotics, autonomy and applied AI.
    </p>

    <div className="link-row">
      <a className="text-link" href={resumePdf} target="_blank" rel="noopener noreferrer">
        Résumé
      </a>
      {contactLinks.map(({ label, href }) => (
        <a key={label} className="text-link" href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ))}
    </div>

    <section className="section">
      <h2>Selected work</h2>
      <WorkList items={selectedWork} />
      <Link className="more-link" to="/projects">All projects →</Link>
    </section>

    <section className="section">
      <h2>Education</h2>
      <WorkList items={education} />
    </section>
  </div>
);

export default Home;
