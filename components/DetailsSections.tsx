"use client";

import { motion } from "framer-motion";
import { bugattiData } from "@/data/product";
import { cn } from "@/lib/cn";

export default function DetailsSections() {
    const sections = bugattiData.sections;

    return (
        <div className="bg-brand-black text-white py-24 md:py-48 px-6 md:px-20 lg:px-32 space-y-48">
            {sections.map((section, index) => (
                <motion.section
                    key={section.id}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={cn(
                        "grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center",
                        section.align === "right" ? "md:direction-rtl" : ""
                    )}
                >
                    {/* Text Content */}
                    <div className={cn("order-2", section.align === "right" ? "md:order-2" : "md:order-1")}>
                        <p className="text-brand-blue/80 font-bold tracking-[0.2em] mb-4 uppercase">
                            {section.subtitle}
                        </p>
                        <h2 className="text-4xl md:text-6xl font-display mb-8">
                            {section.title}
                        </h2>
                        <p className="text-white/60 text-lg leading-relaxed max-w-xl">
                            {section.description}
                        </p>
                    </div>

                    {/* Visual Content */}
                    <div
                        className={cn(
                            "order-1 aspect-[4/3] relative group",
                            section.align === "right" ? "md:order-1" : "md:order-2"
                        )}
                    >
                        {section.image ? (
                            <img
                                src={section.image}
                                alt={section.title}
                                className={cn(
                                    "w-full h-full object-center transition-transform duration-700 group-hover:scale-105",
                                    index > 0 ? "object-contain scale-90" : "object-cover"
                                )}
                            />
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-[url('/grid-pixel.png')] opacity-20" />
                                <div className="absolute inset-0 flex items-center justify-center text-white/5 text-9xl font-display font-bold select-none group-hover:text-white/10 transition-colors duration-700">
                                    {index + 1}
                                </div>
                            </>
                        )}

                        {/* Decorative elements */}
                        {/* Decorative elements removed per request */}
                    </div>
                </motion.section>
            ))}
        </div>
    );
}
