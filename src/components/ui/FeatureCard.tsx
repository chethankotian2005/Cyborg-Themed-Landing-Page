"use client";

import { ReactNode } from "react";

interface FeatureCardProps {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ id, icon, title, description }: FeatureCardProps) {
  return (
    <div 
      className="glass-panel p-lg relative group transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_24px_rgba(0,245,255,0.25)] hover:border-[#00F5FF] hover:bg-[#00f5ff0d] overflow-hidden"
    >
      <div className="absolute top-2 right-3 font-data-label text-[11px] text-[#00F5FF] p-sm">{id}</div>
      <div className="text-primary-fixed-dim mb-md drop-shadow-[0_0_6px_#00F5FF] transition-all">
        {icon}
      </div>
      <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">{title}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant">{description}</p>
      
      {/* Animated bottom border */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-[#00F5FF] w-0 group-hover:w-full transition-all duration-300"></div>
    </div>
  );
}
