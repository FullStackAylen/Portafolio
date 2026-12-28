import React from 'react';
import '../styles/Projects.css';
import githubData from '../data/github.json';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';

/**
 * Projects — N4 (dirección Netflix): fila de cards con cover SVG generado y
 * meta real del snapshot de GitHub. El cruce usa el campo `repository` de cada
 * proyecto (el `link` apunta al deploy, no al repo); si no hay match la card
 * igual funciona (solo se omite la meta). La misma fila sirve para los proyectos
 * propios y los colaborativos (App.js pasa los datos y los títulos).
 */
function Projects({ id, projects, kickerKey, titleKey }) {
  const reposByName = React.useMemo(() => {
    const map = {};
    const list = (githubData && githubData.repos) || [];
    for (const repo of list) map[repo.name.toLowerCase()] = repo;
    return map;
  }, []);

  const repoNameFromUrl = (url) => {
    if (!url) return '';
    const match = /github\.com\/[^/]+\/([^/]+?)(?:\.git)?\/?$/.exec(url);
    return match ? match[1].toLowerCase() : '';
  };

  return (
    <section id={id} className="projects">
      <SectionHeading kickerKey={kickerKey} titleKey={titleKey} />
      <div className="project-row">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.07} className="project-row__item">
            <ProjectCard project={project} ghRepo={reposByName[repoNameFromUrl(project.repository)]} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
