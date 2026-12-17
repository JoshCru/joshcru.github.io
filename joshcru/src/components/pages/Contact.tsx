import { contactLinks } from '../../data/links';

const Contact = () => (
  <div className="site-wrap">
    <h1>Contact</h1>
    <p className="lede">The quickest way to reach me is by email.</p>

    <section className="section">
      <ul className="work-list">
        {contactLinks.map(({ label, href }) => (
          <li key={label} className="work-item">
            <span className="work-item__title">{label}</span>
            <a className="work-item__meta text-link" href={href} target="_blank" rel="noopener noreferrer">
              {href.replace(/^mailto:|^https:\/\/(www\.)?|\/$/g, '')}
            </a>
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export default Contact;
