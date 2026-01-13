"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { bugattiData } from "@/data/product";

interface FeatureOverlayPanelProps {
    scrollYProgress: MotionValue<number>;
}

export default function FeatureOverlayPanel({
    scrollYProgress,
}: FeatureOverlayPanelProps) {
    // Staggered reveals mapped to scroll progress P
    // Opacity: Fade IN -> Hold -> Fade OUT
    const opacity1 = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [50, 0, 0, -50]);

    const opacity2 = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [50, 0, 0, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
    const y3 = useTransform(scrollYProgress, [0.65, 0.75, 1], [50, 0, 0]);

    const features = bugattiData.features;

    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center items-end px-6 md:px-20 lg:px-32">
            <div className="space-y-32 md:space-y-48 w-full max-w-md text-right">
                {features[0] && (
                    <motion.div style={{ opacity: opacity1, y: y1 }}>
                        <h3 className="text-xs md:text-sm tracking-[0.2em] text-brand-ice/80 mb-2 uppercase">
                            Aerodynamics
                        </h3>
                        <p className="text-xl md:text-5xl font-display text-white drop-shadow-lg">
                            {features[0]}
                        </p>
                    </motion.div>
                )}

                {features[1] && (
                    <motion.div style={{ opacity: opacity2, y: y2 }}>
                        <h3 className="text-xs md:text-sm tracking-[0.2em] text-brand-ice/80 mb-2 uppercase">
                            Powertrain
                        </h3>
                        <p className="text-xl md:text-5xl font-display text-white drop-shadow-lg">
                            {features[1]}
                        </p>
                    </motion.div>
                )}

                {features[2] && (
                    <motion.div style={{ opacity: opacity3, y: y3 }}>
                        <h3 className="text-xs md:text-sm tracking-[0.2em] text-brand-ice/80 mb-2 uppercase">
                            Craftsmanship
                        </h3>
                        <p className="text-xl md:text-5xl font-display text-white drop-shadow-lg">
                            {features[2]}
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
