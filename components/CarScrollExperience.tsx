"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import CarCanvasSequence from "./CarCanvasSequence";
import FeatureOverlayPanel from "./FeatureOverlayPanel";
import StatChips from "./StatChips";
import { cn } from "@/lib/cn";

export default function CarScrollExperience() {
    const containerRef = useRef<HTMLDivElement>(null);

    // We want a very tall container to allow for slow scrolling
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // CAR TRANSFORMATIONS
    // Move car to left/right as features appear
    // P=0.1 -> P=0.35: Move to left (desktop)
    const xMovement = useTransform(
        scrollYProgress,
        [0.1, 0.35],
        ["0%", "-25%"] // Moves -25% of container width to left
    );

    const scale = useTransform(scrollYProgress, [0.1, 0.35], [1, 0.9]);

    // On Mobile, we might want less movement or different behavior?
    // We can handle that via responsive CSS classes or media queries in hooks?
    // For now, let's keep it simple with CSS classes for positioning wrapper.

    return (
        <section ref={containerRef} className="relative h-[500vh] w-full bg-brand-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Ambient Background Gradient */}
                <div className="absolute inset-0 bg-gradient-radial from-brand-blue/20 to-brand-black/90 pointer-events-none" />

                {/* Car Container with motion */}
                <motion.div
                    style={{ x: xMovement, scale }}
                    className="relative w-full h-full z-0 flex items-center justify-center will-change-transform"
                >
                    <CarCanvasSequence scrollYProgress={scrollYProgress} />
                </motion.div>

                {/* Feature Overlays */}
                <FeatureOverlayPanel scrollYProgress={scrollYProgress} />

                {/* Stats */}
                <StatChips scrollYProgress={scrollYProgress} />

                {/* Scroll Prompt (disappears on scroll) */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Scroll to Explore</p>
                    <div className="w-px h-12 bg-gradient-to-b from-white to-transparent mx-auto" />
                </motion.div>
            </div>
        </section>
    );
}
