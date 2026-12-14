// components/ui/demo.tsx
import React from 'react';
import { GradientCard } from "@/components/ui/gradient-card";

// Data for the cards to demonstrate reusability without photos on hover
export const demoCardData = [
  {
    badgeText: "AI Developer Tool • Live",
    badgeColor: "#10B981", // Emerald
    title: "Repo Readme Bot",
    description: "Generate comprehensive, beautifully styled GitHub READMEs in seconds using autonomous AI code parsing and live preview.",
    ctaText: "Launch Application",
    ctaHref: "https://repo-readme-bot.mondaldebdip007.workers.dev/",
    gradient: "purple" as const,
  },
  {
    badgeText: "Creator Platform",
    badgeColor: "#F27D26", // Brand Orange
    title: "Lumina Studio OS",
    description: "Automated booking system, motorized backdrop controls, and real-time slot scheduling for content creators and filmmakers.",
    ctaText: "Book Studio Space",
    ctaHref: "/studio-booking",
    gradient: "orange" as const,
  },
  {
    badgeText: "Search Engineering",
    badgeColor: "#3B82F6", // Blue
    title: "RankCraft Analytics",
    description: "Real-time Google search positioning, technical Core Web Vitals auditor, and automated local citation rank tracker.",
    ctaText: "Run SEO Audit",
    ctaHref: "/seo-marketing",
    gradient: "green" as const,
  },
  {
    badgeText: "Growth Suite",
    badgeColor: "#8B5CF6", // Purple
    title: "AdCraft Engine",
    description: "High-velocity Meta and Google Ads creative variant synthesizer with automated A/B test copy generation.",
    ctaText: "Explore Ad Platform",
    ctaHref: "/ad-creatives",
    gradient: "gray" as const,
  },
];

export const GradientCardDemo: React.FC = () => {
  return (
    <div className="p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
        {demoCardData.map((card, index) => (
          <GradientCard
            key={index}
            badgeText={card.badgeText}
            badgeColor={card.badgeColor}
            title={card.title}
            description={card.description}
            ctaText={card.ctaText}
            ctaHref={card.ctaHref}
            gradient={card.gradient}
          />
        ))}
      </div>
    </div>
  );
};

export default GradientCardDemo;
