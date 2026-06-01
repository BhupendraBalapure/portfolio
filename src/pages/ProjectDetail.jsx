import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiExternalLink,
  FiLayers,
  FiTag,
  FiLock,
  FiFolder,
} from 'react-icons/fi';
import { getProjectBySlug, projects } from '../data/projects';
import { screenshot } from '../lib/screenshots';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import NotFound from './NotFound';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [loaded, setLoaded] = useState(false);

  const others = useMemo(() => {
    if (!project) return [];
    return projects.filter((p) => p.slug !== project.slug).slice(0, 4);
  }, [project]);

  if (!project) return <NotFound />;
  const isPrivate = !project.url;

  return (
    <>
      <Helmet>
        <title>./{project.slug} ~ {project.name}</title>
        <meta
          name="description"
          content={`${project.name} â€” ${project.type}. ${project.description}`}
        />
      </Helmet>

      <div className="container-page pb-20 pt-10 sm:pt-14">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-term-dim">
          <Link to="/" className="hover:text-accent">~/home</Link>
          <span>/</span>
          <Link to="/#projects" className="hover:text-accent">projects</Link>
          <span>/</span>
          <span className="text-term-bright">{project.slug}</span>
        </nav>

        {/* Hero header */}
        <motion.header
          variants={stagger(0.05, 0.08)}
          initial="hidden"
          animate="show"
          className="mt-6"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="default">{project.type}</Badge>
            {isPrivate && (
              <Badge variant="outline">
                <FiLock className="h-3 w-3" /> private
              </Badge>
            )}
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="mt-4 font-mono text-3xl font-bold leading-tight text-term-bright sm:text-4xl lg:text-5xl text-balance"
          >
            <span className="text-accent">&gt; </span>
            {project.name}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-3xl font-mono text-sm leading-relaxed text-term-muted sm:text-base"
          >
            <span className="text-term-dim">// </span>
            {project.description}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
            {project.url && (
              <Button as="a" href={project.url} target="_blank" rel="noreferrer" variant="primary" size="lg">
                <FiExternalLink className="h-3.5 w-3.5" />
                [ visit_live_site ]
              </Button>
            )}
            <Button as={Link} to="/#projects" variant="outline" size="lg">
              <FiArrowLeft className="h-3.5 w-3.5" />
              [ back_to_projects ]
            </Button>
          </motion.div>
        </motion.header>

        {/* Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 term-box"
        >
          <div className="term-header">
            <FiFolder className="h-3.5 w-3.5" />
            <span>./preview/{project.slug}.png</span>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-term-bg sm:aspect-[16/9]">
            {!loaded && <div className="absolute inset-0 skeleton" />}
            <img
              src={screenshot(project)}
              alt={`${project.name} website screenshot`}
              loading="eager"
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
              className={`h-full w-full object-cover object-top transition-opacity duration-500 ${loaded ? 'opacity-95' : 'opacity-0'}`}
            />
            <div className="pointer-events-none absolute inset-0 bg-scan opacity-20" />
          </div>
        </motion.div>

        {/* Content */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <motion.div
            variants={stagger(0.05, 0.06)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-8"
          >
            <motion.h2
              variants={fadeUp}
              className="font-mono text-xl font-bold text-term-bright sm:text-2xl"
            >
              <span className="text-accent">$</span> ./highlights
            </motion.h2>
            <motion.ul variants={stagger(0.03, 0.05)} className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {project.highlights?.map((h) => (
                <motion.li
                  key={h}
                  variants={fadeUp}
                  className="flex items-start gap-2.5 border border-term-line bg-term-panel p-3.5 font-mono text-xs text-term-text"
                >
                  <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{h}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Sticky meta */}
          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-4"
          >
            <div className="sticky top-24 term-box">
              <div className="term-header">
                <span>$ inspect ./meta</span>
              </div>
              <div className="space-y-4 p-5">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    <FiLayers className="h-3 w-3" /> tech_stack
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="default">{t}</Badge>
                    ))}
                  </div>
                </div>
                <div className="h-px bg-term-line" />
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    <FiTag className="h-3 w-3" /> category
                  </div>
                  <div className="mt-1.5 font-mono text-sm font-medium text-term-bright">
                    {project.category}
                  </div>
                </div>
                <div className="h-px bg-term-line" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    &gt; type
                  </div>
                  <div className="mt-1.5 font-mono text-sm font-medium text-term-bright">
                    {project.type}
                  </div>
                </div>
                {project.url && (
                  <>
                    <div className="h-px bg-term-line" />
                    <Button as="a" href={project.url} target="_blank" rel="noreferrer" variant="primary" className="w-full">
                      <FiExternalLink className="h-3.5 w-3.5" />
                      [ visit_site ]
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Other projects */}
        <section className="mt-16">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="font-mono text-xl font-bold text-term-bright sm:text-2xl">
              <span className="text-accent">$</span> ls ./other-projects
            </h2>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent hover:underline"
            >
              view all <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group block border border-term-line bg-term-panel transition-colors hover:border-accent/60"
              >
                <div className="relative aspect-video overflow-hidden bg-term-bg">
                  <img
                    src={screenshot(p)}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-scan opacity-25" />
                </div>
                <div className="p-3.5">
                  <Badge variant="accent">{p.category}</Badge>
                  <div className="mt-1.5 font-mono text-xs font-semibold text-term-bright group-hover:text-accent">
                    &gt; {p.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
