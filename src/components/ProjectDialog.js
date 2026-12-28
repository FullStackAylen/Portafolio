import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { FaTimes } from 'react-icons/fa';
import '../styles/ProjectDialog.css';

/**
 * Popup del case study. Usa <dialog> nativo: showModal() ya resuelve el foco
 * atrapado, Escape, el fondo inerte y devolver el foco al botón que lo abrió.
 * Va en un portal porque la card recorta su contenido (overflow: hidden).
 */
function ProjectDialog({ project, onClose }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const cs = project.caseStudy;
  const titleId = `dialog-title-${project.id}`;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  const fields = [
    { id: 'role', text: cs.roleKey && t(cs.roleKey) },
    { id: 'problem', text: cs.problemKey && t(cs.problemKey) },
    { id: 'decisions', text: cs.decisionsKey && t(cs.decisionsKey) },
    { id: 'outcome', text: cs.outcomeKey && t(cs.outcomeKey) },
  ].filter((field) => field.text);

  // El <dialog> no tiene padding: un click cuyo target es él mismo cayó en el
  // backdrop. El teclado cierra con Escape o con el botón.
  const closeOnBackdrop = (event) => {
    if (event.target === ref.current) ref.current.close();
  };

  return createPortal(
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="project-dialog__content">
        <button
          type="button"
          className="project-dialog__close"
          onClick={() => ref.current.close()}
        >
          <FaTimes aria-hidden="true" />
          <span className="visually-hidden">{t('case_close')}</span>
        </button>

        {project.image && (
          <img
            className="project-dialog__image"
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt=""
          />
        )}

        <div className="project-dialog__body">
          <h3 className="project-dialog__title" id={titleId}>{project.name}</h3>
          <p className="project-dialog__desc">{t(project.descriptionKey)}</p>

          {cs.stack && cs.stack.length > 0 && (
            <>
              <p className="project-dialog__label" id={`dialog-stack-${project.id}`}>
                {t('case_stack')}
              </p>
              <ul className="project-dialog__stack" aria-labelledby={`dialog-stack-${project.id}`}>
                {cs.stack.map((tech) => (
                  <li key={tech} className="project-dialog__tech">{tech}</li>
                ))}
              </ul>
            </>
          )}

          <dl className="project-dialog__fields">
            {fields.map((field) => (
              <div key={field.id}>
                <dt className="project-dialog__label">{t(`case_${field.id}`)}</dt>
                <dd className="project-dialog__text">{field.text}</dd>
              </div>
            ))}
          </dl>

          <a
            className="button button--primary project-dialog__link"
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
    </dialog>,
    document.body
  );
}

export default ProjectDialog;
