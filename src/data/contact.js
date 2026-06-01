// TODO: replace placeholders with real contact details.
// All contact info on the site is sourced from this single file.

import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';

export const contact = {
  name: 'Bhupendra Balapure',
  role: 'Full Stack Laravel Developer | React Developer',
  email: 'your.email@example.com',
  phone: '+91-XXXXXXXXXX',
  location: 'India',
  github: 'https://github.com/your-handle',
  linkedin: 'https://linkedin.com/in/your-handle',
  resumeUrl: '/resume.pdf',
};

export const contactItems = [
  {
    icon: FiMail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    copyable: true,
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^+\d]/g, '')}`,
    copyable: true,
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: contact.github.replace(/^https?:\/\//, ''),
    href: contact.github,
    external: true,
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: contact.linkedin.replace(/^https?:\/\//, ''),
    href: contact.linkedin,
    external: true,
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: contact.location,
  },
];

export const socialLinks = [
  { name: 'GitHub', href: contact.github, icon: FiGithub },
  { name: 'LinkedIn', href: contact.linkedin, icon: FiLinkedin },
  { name: 'Email', href: `mailto:${contact.email}`, icon: FiMail },
];
