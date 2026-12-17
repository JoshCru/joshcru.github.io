import { Link } from 'react-router-dom';
import type { WorkItem } from '../data/work';

interface WorkListProps {
  items: WorkItem[];
}

// A plain list of projects: title and label on one line, description below.
const WorkList = ({ items }: WorkListProps) => (
  <ul className="work-list">
    {items.map(({ title, to, meta, desc }) => (
      <li key={title} className="work-item">
        {to ? (
          <Link className="work-item__title" to={to}>{title}</Link>
        ) : (
          <span className="work-item__title">{title}</span>
        )}
        <span className="work-item__meta">{meta}</span>
        <p className="work-item__desc">{desc}</p>
      </li>
    ))}
  </ul>
);

export default WorkList;
