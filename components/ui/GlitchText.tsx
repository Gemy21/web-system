import { useState } from "react";
import { motion } from "framer-motion";

export const GlitchText = ({ text, className = "" }: { text: string; className?: string }) => {
    return (
        <span className={`relative inline-block group cursor-default ${className}`}>
            <span className="relative z-10">{text}</span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-neon-green opacity-0 group-hover:opacity-100 group-hover:translate-x-[2px] transition-all duration-100 select-none">
                {text}
            </span>
            <span className="absolute top-0 left-0 -z-10 w-full h-full text-electric-purple opacity-0 group-hover:opacity-100 group-hover:-translate-x-[2px] transition-all duration-100 select-none">
                {text}
            </span>
        </span>
    );
};
