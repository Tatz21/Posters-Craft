import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

export interface GradientCardProps extends HTMLMotionProps<'div'> {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  gradientClassName?: string;
  glow?: boolean;
  glowColor?: string;
  badge?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
}

export const GradientCard: React.FC<GradientCardProps> = ({
  children,
  className,
  containerClassName,
  gradientClassName,
  glow = true,
  glowColor = 'rgba(242, 125, 38, 0.18)',
  badge,
  icon,
  title,
  description,
  ...props
}) => {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={cn(
        'group relative rounded-2xl p-[1px] transition-all duration-300',
        'bg-gradient-to-b from-black/10 via-black/5 to-transparent dark:from-white/15 dark:via-white/5 dark:to-transparent',
        'hover:from-[#F27D26]/60 hover:via-[#ff8e3d]/30 hover:to-transparent',
        containerClassName
      )}
      {...props}
    >
      {/* Ambient background glow on hover */}
      {glow && (
        <div
          className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)` }}
        />
      )}

      {/* Inner Card Container */}
      <div
        className={cn(
          'relative h-full w-full rounded-[15px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden',
          'bg-white text-neutral-900 border border-black/[0.08] shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.03)]',
          'dark:bg-[#121212] dark:text-[#F5F5F0] dark:border-white/5 dark:shadow-none',
          className
        )}
      >
        {/* Subtle decorative radial light */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-black/[0.02] dark:bg-white/[0.03] rounded-full blur-2xl pointer-events-none group-hover:bg-[#F27D26]/10 transition-colors" />

        {/* Header slot if badge, icon or title passed */}
        {(badge || icon || title) && (
          <div className="mb-4">
            <div className="flex items-center justify-between gap-3 mb-3">
              {icon && (
                <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-[#F27D26] group-hover:scale-105 transition-transform">
                  {icon}
                </div>
              )}
              {badge && (
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium tracking-wide bg-neutral-100 dark:bg-white/5 border border-black/10 dark:border-white/10 text-neutral-700 dark:text-white/70 group-hover:text-black dark:group-hover:text-white transition-colors">
                  {badge}
                </span>
              )}
            </div>

            {title && (
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-[#F5F5F0] transition-colors">
                {title}
              </h3>
            )}

            {description && (
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-white/60 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Main Content Body */}
        {children}
      </div>
    </motion.div>
  );
};

export default GradientCard;
