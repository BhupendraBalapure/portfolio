import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss as SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiLaravel,
  SiLivewire,
  SiPhp,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVite,
} from 'react-icons/si';
import { FiServer, FiCode, FiDatabase, FiTool } from 'react-icons/fi';

export const skillGroups = [
  {
    title: 'Frontend',
    icon: FiCode,
    skills: [
      { name: 'React.js', level: 90, icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', level: 92, icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML5', level: 96, icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', level: 94, icon: SiCss3, color: '#1572B6' },
      { name: 'Tailwind CSS', level: 92, icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Bootstrap', level: 90, icon: SiBootstrap, color: '#7952B3' },
    ],
  },
  {
    title: 'Backend',
    icon: FiServer,
    skills: [
      { name: 'Laravel', level: 95, icon: SiLaravel, color: '#FF2D20' },
      { name: 'Livewire', level: 90, icon: SiLivewire, color: '#FB70A9' },
      { name: 'PHP', level: 94, icon: SiPhp, color: '#777BB4' },
      { name: 'REST API', level: 92, icon: FiServer, color: '#3B82F6' },
    ],
  },
  {
    title: 'Database',
    icon: FiDatabase,
    skills: [{ name: 'MySQL', level: 93, icon: SiMysql, color: '#4479A1' }],
  },
  {
    title: 'Tools',
    icon: FiTool,
    skills: [
      { name: 'Git', level: 92, icon: SiGit, color: '#F05032' },
      { name: 'GitHub', level: 92, icon: SiGithub, color: '#94A3B8' },
      { name: 'Postman', level: 90, icon: SiPostman, color: '#FF6C37' },
      { name: 'Vite', level: 88, icon: SiVite, color: '#646CFF' },
    ],
  },
];

export const additionalSkills = [
  'API Integration',
  'Authentication',
  'CRUD Operations',
  'Payment Integration',
  'Responsive Design',
  'SEO Optimization',
  'Performance Tuning',
  'Admin Dashboards',
  'Role-based Access',
];
