import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiExternalLink, FiArrowUpRight, FiLock, FiFolder } from 'react-icons/fi';
import { Badge } from './ui/Badge';
import { screenshot } from '../lib/screenshots';

export const ProjectCard = ({ project, index = 0 }) => {
  const [loaded, setLoaded] = useState(false);
  const isPrivate = !project.url;
  const imgSrc = screenshot(project);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
      className="group flex flex-col border border-term-line bg-term-panel transition-colors duration-150 hover:border-accent/60"
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 border-b border-term-line bg-term-panel-2 px-3.5 py-2">
        <FiFolder className="h-3 w-3 shrink-0 text-accent" />
        <span className="truncate font-mono text-[11px] text-term-muted">
          ./{project.slug}
        </span>
        <span className="ml-auto font-mono text-[9px] uppercase tracking-wider text-term-dim">
          {project.category}
        </span>
      </div>

      {/* Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden bg-term-bg">
        {!loaded && <div className="absolute inset-0 skeleton" />}
        <img
          src={imgSrc}
          alt={`${project.name} website screenshot`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-[1.03] ${
            loaded ? 'opacity-95' : 'opacity-0'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-scan opacity-25" />
        {isPrivate && (
          <div className="absolute right-2 top-2 inline-flex items-center gap-1 border border-term-line bg-term-bg/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-term-muted backdrop-blur-sm">
            <FiLock className="h-2.5 w-2.5" />
            Private
          </div>
        )}
        {/* corner brackets on hover */}
        <div className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        <div className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        <div className="pointer-events-none absolute left-2 bottom-2 h-3 w-3 border-l border-b border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        <div className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-mono text-base font-bold text-term-bright transition-colors group-hover:text-accent">
          <span className="text-accent">&gt; </span>{project.name}
        </h3>
        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-term-dim">
          {project.type}
        </div>
        <p className="mt-2.5 line-clamp-2 font-mono text-xs leading-relaxed text-term-muted">
          <span className="text-term-dim">// </span>
          {project.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1">
          {project.tech.slice(0, 4).map((t) => (
            <Badge key={t} variant="default">{t}</Badge>
          ))}
          {project.tech.length > 4 && (
            <Badge variant="outline">+{project.tech.length - 4}</Badge>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 pt-1">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 border border-accent bg-accent/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-term-bg"
            >
              <FiExternalLink className="h-3 w-3" />
              visit
            </a>
          ) : (
            <span className="inline-flex flex-1 items-center justify-center gap-1.5 border border-term-line bg-term-panel-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-term-dim">
              <FiLock className="h-3 w-3" />
              private
            </span>
          )}
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center justify-center gap-1.5 border border-term-line bg-term-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-term-text transition-all hover:border-accent hover:text-accent"
          >
            details
            <FiArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
