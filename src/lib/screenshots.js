// Resolves the screenshot path for a project.
// All 17 live-URL projects have a locally hosted PNG under /public/projects/{slug}.png.
// Emergency Seva (no URL) falls back to the placeholder SVG.

export const screenshot = (project) => {
  if (!project) return '/placeholder-project.svg';
  if (!project.url) return '/placeholder-project.svg';
  return `/projects/${project.slug}.png`;
};
