"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { bugattiData } from "@/data/product";

interface StatChipsProps {
    scrollYProgress: MotionValue<number>;
}

export default function StatChips({ scrollYProgress }: StatChipsProps) {
    // Stats appear late in the sequence: 0.75 - 0.9
    const opacity = useTransform(scrollYProgress, [0.75, 0.9], [0, 1]);
    const y = useTransform(scrollYProgress, [0.75, 0.9], [100, 0]);

    return (
        <motion.div
            style={{ opacity, y }}
            className="absolute bottom-12 left-0 right-0 z-20 flex justify-center w-full pointer-events-none"
        >
            <div className="flex flex-wrap gap-4 md:gap-8 justify-center items-center">
                {bugattiData.stats.map((stat, i) => (
                    <div
                        key={i}
                        className="bg-brand-black/40 backdrop-blur-md border border-white/10 px-6 py-4 rounded-sm min-w-[140px] text-center"
                    >
                        <p className="text-xs tracking-widest text-white/60 mb-1 uppercase">
                            {stat.label}
                        </p>
                        <p className="text-xl md:text-2xl font-display text-white">
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
