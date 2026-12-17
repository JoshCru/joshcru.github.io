import type { WorkItem } from '../../data/work';
import WorkList from '../WorkList';

interface ProjectGroup {
  name: string;
  items: WorkItem[];
}

const groups: ProjectGroup[] = [
  {
    name: 'Research',
    items: [
      { title: 'AI feedback for engineering drawings', to: '/thesis', meta: 'Thesis', desc: 'Fine-tuning GPT models to give automated feedback on engineering drawings. Awarded a Distinction.' },
    ],
  },
  {
    name: 'Mechatronics',
    items: [
      { title: 'Autonomous robot system', meta: 'MTRN3100', desc: 'Navigation, object detection and path planning for an autonomous robot.' },
      { title: 'Advanced autonomous systems', meta: 'MTRN4010', desc: 'Machine learning for robotics, SLAM and path planning.' },
      { title: 'Computing for mechatronics', meta: 'MTRN2500', desc: 'Embedded programming and real-time control in C.' },
    ],
  },
  {
    name: 'Software',
    items: [
      { title: 'Software engineering capstone', meta: 'COMP3900', desc: 'A team-built web application in React, Node.js and PostgreSQL.' },
      { title: 'Software engineering fundamentals', meta: 'COMP1531', desc: 'Team development in Python and Flask, with version control and testing.' },
      { title: 'Object-oriented design', meta: 'COMP2511', desc: 'Design patterns and software architecture in Java.' },
      { title: 'Operating systems', meta: 'COMP3231', desc: 'Scheduling, memory management and file systems in C.' },
      { title: 'Database systems', meta: 'COMP3311', desc: 'Schema design and query optimisation in PostgreSQL.' },
      { title: 'Programming in Rust', meta: 'COMP6991', desc: 'Memory safety, concurrency and performance.' },
      { title: 'Algorithms', meta: 'COMP3121', desc: 'Algorithm design and complexity analysis.' },
    ],
  },
  {
    name: 'Other',
    items: [
      { title: 'ASX portfolio rebalancer', to: '/rebalance-calculator', meta: 'Tool', desc: 'Works out the trades needed to bring a share portfolio back to its target allocation.' },
      { title: 'Web frontend programming', meta: 'COMP6080', desc: 'React, state management and responsive design.' },
      { title: 'Satellite systems engineering', meta: 'AERO9500', desc: 'Satellite communication and orbital mechanics in Python and MATLAB.' },
    ],
  },
];

const Projects = () => (
  <div className="site-wrap">
    <h1>Projects</h1>
    <p className="lede">Research, coursework and side projects from my degrees at UNSW.</p>

    {groups.map(({ name, items }) => (
      <section key={name} className="section">
        <h2>{name}</h2>
        <WorkList items={items} />
      </section>
    ))}
  </div>
);

export default Projects;
