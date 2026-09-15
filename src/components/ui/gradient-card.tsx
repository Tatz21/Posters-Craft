// src/components/ui/gradient-card.tsx

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";

import { cn } from "@/lib/utils";

// Define variants for the card's overall style using cva
const cardVariants = cva(
  "relative flex flex-col justify-between h-full w-full overflow-hidden rounded-2xl p-7 sm:p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl cursor-pointer group select-none",
  {
    variants: {
      gradient: {
        orange: "bg-gradient-to-br from-orange-100 to-amber-200/50 text-neutral-900 border border-orange-200/80 hover:border-orange-300",
        gray: "bg-gradient-to-br from-slate-100 to-slate-200/50 text-neutral-900 border border-slate-200/80 hover:border-slate-300",
        purple: "bg-gradient-to-br from-purple-100 to-indigo-200/50 text-neutral-900 border border-purple-200/80 hover:border-purple-300",
        green: "bg-gradient-to-br from-emerald-100 to-teal-200/50 text-neutral-900 border border-emerald-200/80 hover:border-emerald-300",
        blue: "bg-gradient-to-br from-blue-100 to-cyan-200/50 text-neutral-900 border border-blue-200/80 hover:border-blue-300",
      },
    },
    defaultVariants: {
      gradient: "gray",
    },
  }
);

// Define the props interface for type safety and reusability
export interface GradientCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag">,
    VariantProps<typeof cardVariants> {
  badgeText?: string;
  badgeColor?: string; // Hex color string, e.g., "#FF5733"
  title?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  imageUrl?: string; // Retained for interface compatibility, but photos are NOT rendered on product cards
  containerClassName?: string;
  glowColor?: string;
  glow?: boolean;
  children?: React.ReactNode;
  onHoverView?: (e: React.MouseEvent) => void;
  hoverViewText?: string;
  showHoverViewBadge?: boolean;
}

const GradientCard = React.forwardRef<HTMLDivElement, GradientCardProps>(
  (
    {
      className,
      containerClassName,
      gradient,
      badgeText,
      badgeColor,
      title,
      description,
      ctaText,
      ctaHref,
      children,
      onClick,
      onHoverView,
      hoverViewText = "Hover View",
      showHoverViewBadge = true,
      ...props
    },
    ref
  ) => {
    // Interactive 3D tilt physics using Framer Motion
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 350, damping: 25 });
    const mouseYSpring = useSpring(y, { stiffness: 350, damping: 25 });

    // Subtle, studio-grade tilt range: maximum ~5 degrees
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [5, -5]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5]);

    const cardRectRef = React.useRef<{ left: number; top: number; width: number; height: number } | null>(null);

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      cardRectRef.current = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      let rect = cardRectRef.current;
      if (!rect) {
        const r = e.currentTarget.getBoundingClientRect();
        rect = { left: r.left, top: r.top, width: r.width, height: r.height };
        cardRectRef.current = rect;
      }
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPct = mouseX / rect.width - 0.5;
      const yPct = mouseY / rect.height - 0.5;
      x.set(xPct);
      y.set(yPct);
    };

    const handleMouseLeave = () => {
      cardRectRef.current = null;
      x.set(0);
      y.set(0);
    };

    const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (onClick) {
        onClick(e);
      }
      if (ctaHref && !e.defaultPrevented) {
        const target = e.target as HTMLElement;
        if (target.closest("a, button")) {
          return;
        }
        if (ctaHref.startsWith("http://") || ctaHref.startsWith("https://")) {
          window.open(ctaHref, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = ctaHref;
        }
      }
    };

    const handleHoverViewClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      if (onHoverView) {
        onHoverView(e);
      } else if (ctaHref) {
        if (ctaHref.startsWith("http://") || ctaHref.startsWith("https://")) {
          window.open(ctaHref, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = ctaHref;
        }
      }
    };

    return (
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.025 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn("h-full [perspective:1000px]", containerClassName)}
        onClick={handleCardClick}
      >
        <div
          className={cn(cardVariants({ gradient }), className)}
          {...props}
        >
          {/* Subtle light sweep on hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Hover View Badge Button */}
          {showHoverViewBadge && (
            <button
              type="button"
              onClick={handleHoverViewClick}
              className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-neutral-900 text-xs font-mono font-medium shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 border border-black/10 hover:bg-white hover:scale-105 active:scale-95 cursor-pointer"
              title="Click to view details or launch"
            >
              <Eye className="w-3.5 h-3.5 text-neutral-800" />
              <span>{hoverViewText}</span>
            </button>
          )}

          {/* NOTE: Strictly no photos/images on hover on product cards per instructions */}

          {/* Card Content or Custom Children */}
          {children ? (
            <div className="z-10 flex flex-col h-full">{children}</div>
          ) : (
            <div className="z-10 flex flex-col h-full justify-between">
              <div>
                {/* Top Badge */}
                {badgeText && (
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs sm:text-sm font-semibold text-neutral-800 backdrop-blur-md w-fit border border-black/10 shadow-xs">
                    <span
                      className="h-2 w-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: badgeColor || "#F27D26" }}
                    />
                    <span>{badgeText}</span>
                  </div>
                )}

                {/* Title and Description */}
                {title && (
                  <h3 className="text-2xl sm:text-3xl font-bold mb-2 tracking-tight text-neutral-900">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="text-neutral-700 max-w-sm text-sm sm:text-base leading-relaxed">
                    {description}
                  </p>
                )}
              </div>

              {/* Call to Action Link */}
              {ctaText && ctaHref && (
                <a
                  href={ctaHref}
                  target={ctaHref.startsWith("http") ? "_blank" : undefined}
                  rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group/btn mt-6 inline-flex items-center gap-2 text-sm font-bold text-neutral-900 hover:text-black transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    );
  }
);
GradientCard.displayName = "GradientCard";

export { GradientCard, cardVariants };
export default GradientCard;
