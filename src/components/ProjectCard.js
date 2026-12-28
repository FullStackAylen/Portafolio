import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/ProjectCard.css';
import ProjectCover from './ProjectCover';
import ProjectDialog from './ProjectDialog';

/**
 * Card de proyecto estilo Netflix (N4): captura real de la app (o cover SVG si
 * todavía no hay imagen), título, descripción localizada y —si el snapshot de
 * GitHub tiene el repo— meta real (lenguaje, stars, último push). El case study
 * completo se abre en un popup (ProjectDialog) para que la card no quede larga
 * (feedback del propietario). Mientras `caseStudy` esté vacío se muestra el
 * estado draft honesto y jamás texto inventado (AGENTS.md §3).
 *
 * Toda la card es clickeable vía pseudo-elemento del link (stretched link):
 * un solo destino accesible: el deploy o, si no hay, el repo. El botón "Ver más"
 * se eleva por encima del pseudo para poder abrir el popup sin navegar.
 *
 * El nombre del repo se deriva del `repository` del proyecto (dato real) para
 * cruzarlo con src/data/github.json. Los repos del propietario son privados:
 * sin match, la card solo omite la meta.
 */
function ProjectCard({ project, ghRepo }) {
  const { t, i18n } = useTranslation();
  const [dialogOpen, setDialogOpen] = useState(false);
  const cs = project.caseStudy || {};
  const hasStudy = Boolean(
    cs.problemKey || cs.roleKey || (cs.stack && cs.stack.length) || cs.decisionsKey || cs.outcomeKey
  );

  const pushedLabel = ghRepo
    ? new Intl.DateTimeFormat(i18n.language, { month: 'short', year: 'numeric' }).format(
        new Date(ghRepo.pushedAt)
      )
    : null;

  return (
    <article className={hasStudy ? 'project-card' : 'project-card project-card--draft'}>
      {project.image ? (
        <img
          className="project-card__image"
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          alt={t('project_image_alt', { name: project.name })}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <ProjectCover project={project} language={ghRepo && ghRepo.language} />
      )}

      <div className="project-card__body">
        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__desc">{t(project.descriptionKey)}</p>

        {ghRepo && (
          <p className="project-card__meta">
            {ghRepo.language}
            {ghRepo.stars > 0 && ` · ★ ${ghRepo.stars}`}
            {pushedLabel && ` · ${t('project_pushed', { date: pushedLabel })}`}
          </p>
        )}

        {!hasStudy && <p className="project-card__note">{t('case_in_progress')}</p>}

        {/* Links = deploy de la app (decisión del propietario: los repos son
            privados; el GitHub público se menciona en la sección Skills). Un
            proyecto sin `link` tiene repo público y enlaza a él. */}
        <div className="project-card__actions">
          {hasStudy && (
            <button
              type="button"
              className="project-card__more"
              aria-haspopup="dialog"
              onClick={() => setDialogOpen(true)}
            >
              {t('case_more')}
              <span className="visually-hidden">{` — ${project.name}`}</span>
            </button>
          )}
          <a
            className="project-card__link button button--quiet"
            href={project.link || project.repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(project.link ? 'viewProj' : 'viewCode')}
            <span className="visually-hidden">
              {` — ${project.name} (${t('opens_new_tab')})`}
            </span>
          </a>
        </div>
      </div>

      {dialogOpen && (
        <ProjectDialog project={project} onClose={() => setDialogOpen(false)} />
      )}
    </article>
  );
}

export default ProjectCard;
