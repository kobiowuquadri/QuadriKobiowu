/* eslint-disable react/prop-types */
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projectsData';

const FEATURED_PROJECT_LIMIT = 6;

export default function Projects() {
  return (
    <section id="projects" className="section-block">
      <div className="shell">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" />Portfolio</p><h2 className="section-title">Selected projects</h2></div>
          <Link className="text-link" to="/projects">View all {projects.length} projects</Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, FEATURED_PROJECT_LIMIT).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

export function ProjectCard({ project }) {
  const externalLinks = [
    [project.githubLink, FiGithub, 'source code'], [project.liveLink, FiExternalLink, 'website'],
    [project.appStoreLink, FaApple, 'on the App Store'], [project.playStoreLink, FaGooglePlay, 'on Google Play'],
  ];
  return (
    <article className="work-card">
      <Link className="work-image" to={`/project/${project.id}`} aria-label={`View ${project.title} project`}>
        {project.image ? <img src={project.image} alt="" loading="lazy" /> : <span>{project.visualLabel || project.title}</span>}
      </Link>
      <div className="work-body">
        <p className="item-meta">{project.category}</p>
        <h3><Link to={`/project/${project.id}`}>{project.title}</Link></h3>
        <p>{project.shortDescription}</p>
        <div className="work-links">
          <Link to={`/project/${project.id}`} className="text-link" aria-label={`Read ${project.title} case study`}>View project</Link>
          <div>{externalLinks.filter(([url]) => url).map(([url, Icon, label]) => <a key={label} aria-label={`${project.title} ${label}`} href={url} target="_blank" rel="noreferrer"><Icon /></a>)}</div>
        </div>
      </div>
    </article>
  );
}
