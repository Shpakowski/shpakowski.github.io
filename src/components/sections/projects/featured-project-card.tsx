import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import type { ProjectConfig } from '@/config';
import { StackPills } from '@/components/ui';

interface FeaturedProjectCardProps {
  project: ProjectConfig;
  index: number;
}

export function FeaturedProjectCard({ project, index }: FeaturedProjectCardProps) {
  const { t } = useTranslation();
  const targetHref = project.href;

  return (
    <motion.a
      href={targetHref}
      target={targetHref ? '_blank' : undefined}
      rel={targetHref ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.12, duration: 0.4 }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={`
        sm:col-span-2 group relative flex flex-col overflow-hidden rounded-xl cursor-pointer
        bg-card border border-border
        ${project.accent.border}
        transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
      `}
      style={{
        boxShadow: '0 1px 4px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          `0 8px 32px ${project.accent.glow}, 0 2px 8px rgba(0,0,0,0.06)`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          '0 1px 4px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)';
      }}
    >
      {/* Accent top bar */}
      <div
        className={`h-[3px] w-full ${project.accent.bar} origin-left scale-x-[0.35] group-hover:scale-x-100 transition-transform duration-500 ease-out`}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 px-6 py-6 items-center">
        {/* Left: Brand logo (already contains name) + useful tagline + readable description + Top-5 stack */}
        <div className="md:col-span-7 flex flex-col items-start gap-2.5 min-w-0">
          <div className="overflow-hidden">
            <img
              src={project.logo}
              alt={t(project.nameKey)}
              className="h-14 sm:h-16 w-auto -ml-4 invert dark:invert-0 opacity-90 group-hover:opacity-100 transition-all duration-300 group-hover:scale-[1.03]"
            />
          </div>

          {project.taglineKey && (
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              {t(project.taglineKey)}
            </h3>
          )}

          <p className="text-sm text-left w-full leading-relaxed text-muted">
            {t(project.descriptionKey)}
          </p>

          {project.stack && project.stack.length > 0 && (
            <div className="w-full -mt-1 text-left">
              <StackPills stack={project.stack} />
            </div>
          )}
        </div>

        {/* Right: Clean theme-synced app preview */}
        {project.preview && (
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-lg border border-border/80 bg-background/60">
              <img
                src={project.preview.light}
                alt={t(project.preview.altKey)}
                loading="lazy"
                className="block dark:hidden w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <img
                src={project.preview.dark}
                alt={t(project.preview.altKey)}
                loading="lazy"
                className="hidden dark:block w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}
      </div>
    </motion.a>
  );
}
