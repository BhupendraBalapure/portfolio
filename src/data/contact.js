// Single source of truth for all contact info shown on the site.

import { FiMail, FiPhone, FiMapPin, FiGithub } from 'react-icons/fi';

export const contact = {
  name: 'Bhupendra Balapure',
  role: 'Full Stack Laravel Developer | React Developer',
  email: 'bhupendrabalapure@gmail.com',
  phone: '+91 89993 55932',
  location: 'India',
  github: 'https://github.com/BhupendraBalapure',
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
    icon: FiMapPin,
    label: 'Location',
    value: contact.location,
  },
];

export const socialLinks = [
  { name: 'GitHub', href: contact.github, icon: FiGithub },
  { name: 'Email', href: `mailto:${contact.email}`, icon: FiMail },
];
