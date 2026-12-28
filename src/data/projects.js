import financeImage from '../Assets/projects/finance.webp';
import samaritanaImage from '../Assets/projects/samaritana.webp';
import fitlifeImage from '../Assets/projects/fitlife.webp';
import uniplanImage from '../Assets/projects/uniplan.webp';
import jobbranchImage from '../Assets/projects/jobbranch.webp';
import altoqueImage from '../Assets/projects/altoque.webp';

// Proyectos reales del propietario (AGENTS.md §3). Los textos visibles
// (descripción y case study) viven en src/locales/ vía claves i18n para
// existir en ambos idiomas; acá solo quedan ids, links y stack (nombres
// propios de tecnología, no traducibles).

// Capturas reales de cada app; las pantallas con sesión usan datos de demo.
export const projects = [
  {
    id: 'finance',
    name: 'FinanceApp — Personal Expense Manager',
    descriptionKey: 'project_finance',
    image: { src: financeImage, width: 1280, height: 720 },
    link: 'https://financeapp-rho-nine.vercel.app/login',
    repository: 'https://github.com/FullStackAylen/FinanceApp',
    caseStudy: {
      problemKey: 'case_finance_problem',
      roleKey: 'case_finance_role',
      stack: [
        'React Native',
        'Expo SDK 57',
        'TypeScript',
        'Expo Router',
        'Vercel Functions',
        'PostgreSQL (Neon)',
        'SecureStore / Keychain / Keystore',
        'Jest',
        'ESLint'
      ],
      decisionsKey: 'case_finance_decisions',
      outcomeKey: 'case_finance_outcome'
    }
  },
  {
    id: 'samaritana',
    name: 'Samaritana — E-commerce',
    descriptionKey: 'project_samaritana',
    image: { src: samaritanaImage, width: 1280, height: 720 },
    link: 'https://frontend-blush-mu-29.vercel.app/tienda',
    repository: 'https://github.com/FullStackAylen/Samaritana.git', // URL real del repositorio (pendiente del propietario)
    caseStudy: {
      problemKey: 'case_samaritana_problem',
      roleKey: 'case_samaritana_role',
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'shadcn/ui',
        'TanStack Query',
        'React Hook Form',
        'Zod',
        'React Router',
        'Framer Motion',
        'ASP.NET Core Web API',
        '.NET 9',
        'Entity Framework Core',
        'PostgreSQL',
        'Clean Architecture'
      ],
      decisionsKey: 'case_samaritana_decisions',
      outcomeKey: 'case_samaritana_outcome'
    }
  },
  {
    id: 'fitnessApp',
    name: 'Kenko fitnessApp — Fitness Tracker',
    descriptionKey: 'project_fitnessApp',
    image: { src: fitlifeImage, width: 1280, height: 720 },
    link: 'https://v0-fitnessapp-fitlife.vercel.app/login',
    repository: 'https://github.com/FullStackAylen/FitnessApp-FitLife.git', // URL real del repositorio (pendiente del propietario)
    caseStudy: {
      problemKey: 'case_fitnessApp_problem',
      roleKey: 'case_fitnessApp_role',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'shadcn/ui',
        'Drizzle ORM',
        'Vercel Postgres (Neon)',
        'Auth.js v5',
        'Google Gemini',
        'Vitest',
        'Playwright'
      ],
      decisionsKey: 'case_fitnessApp_decisions',
      outcomeKey: 'case_fitnessApp_outcome'
    }
  },
  {
    // Sin `repository`: el repo es privado y la card enlaza al deploy.
    id: 'uniplan',
    name: 'UniPlan — Academic Planner',
    descriptionKey: 'project_uniplan',
    image: { src: uniplanImage, width: 1280, height: 720 },
    link: 'https://uniplan-gamma.vercel.app/',
    caseStudy: {
      problemKey: 'case_uniplan_problem',
      roleKey: 'case_uniplan_role',
      stack: ['React', 'TypeScript', 'React Router', 'date-fns', 'Jest', 'React Testing Library'],
      decisionsKey: 'case_uniplan_decisions',
      outcomeKey: 'case_uniplan_outcome'
    }
  }
];

// Proyectos hechos en equipo: el rol describe solo la parte del propietario.
export const teamProjects = [
  {
    // Proyecto académico, sin deploy: la card enlaza al repo público.
    id: 'jobbranch',
    name: 'JobBranch — Job Search Platform',
    descriptionKey: 'project_jobbranch',
    image: { src: jobbranchImage, width: 1158, height: 651 },
    repository: 'https://github.com/Octaviocossy/job-branch-uai',
    caseStudy: {
      problemKey: 'case_jobbranch_problem',
      roleKey: 'case_jobbranch_role',
      stack: [
        'NestJS',
        'Next.js',
        'React',
        'TypeScript',
        'PostgreSQL',
        'Drizzle ORM',
        'Zod',
        'TanStack Query',
        'Tailwind CSS',
        'Turborepo',
        'Vitest'
      ],
      decisionsKey: 'case_jobbranch_decisions',
      outcomeKey: 'case_jobbranch_outcome'
    }
  },
  {
    // Sin `link`: el backend del deploy (Render) ya no existe y la demo abre
    // vacía. Al restaurarlo: https://app-mdw-2025.vercel.app/
    id: 'altoque',
    name: 'Altoque — Ordering Platform',
    descriptionKey: 'project_altoque',
    image: { src: altoqueImage, width: 1280, height: 720 },
    repository: 'https://github.com/calvoclucas/app-mdw-2025',
    caseStudy: {
      problemKey: 'case_altoque_problem',
      roleKey: 'case_altoque_role',
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Redux Toolkit',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'MongoDB',
        'Mongoose',
        'Firebase Authentication',
        'Joi'
      ],
      decisionsKey: 'case_altoque_decisions',
      outcomeKey: 'case_altoque_outcome'
    }
  }
];
