import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { WorkItem } from '../data/work';

interface WorkListProps {
  items: WorkItem[];
}

// A plain list of projects: title and label on one line, description below.
// Each row gets its position as --i, so a revealing section can bring rows in one by one.
const WorkList = ({ items }: WorkListProps) => (
  <ul className="work-list">
    {items.map(({ title, to, meta, desc }, i) => (
      <li key={title} className="work-item" style={{ '--i': i } as CSSProperties}>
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
