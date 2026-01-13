"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { bugattiData } from "@/data/product";
import { addToCart } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { Check, ShoppingBag } from "lucide-react";

const VARIANTS = [
    { id: 'pure', name: 'Pur Sport', color: '#1a1a1a' },
    { id: 'super', name: 'Super Sport', color: '#002855' },
    { id: 'noir', name: 'La Voiture Noire', color: '#000000' }
];

export default function BuyNowSection() {
    const [selectedVariant, setSelectedVariant] = useState(VARIANTS[1]);
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        addToCart({
            id: `${bugattiData.id}-${selectedVariant.id}`,
            name: `${bugattiData.name} - ${selectedVariant.name}`,
            price: 0, // Request Price
            quantity: 1,
            options: { variant: selectedVariant.name }
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 3000);
    };

    return (
        <section id="buy-now" className="bg-gradient-to-t from-brand-charcoal to-brand-black py-32 px-6">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-brand-black/50 backdrop-blur-lg border border-white/10 p-8 md:p-16 rounded-xl relative overflow-hidden"
                >
                    {/* Background glow */}
                    <div className="absolute -top-1/2 -right-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />

                    <div className="grid md:grid-cols-2 gap-16 relative z-10">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-display mb-4">{bugattiData.name}</h2>
                            <p className="text-2xl text-brand-ice mb-8">{bugattiData.tagline}</p>

                            <div className="space-y-6 mb-12">
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span className="text-white/60">Base Price</span>
                                    <span className="text-xl font-bold">{bugattiData.price}</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span className="text-white/60">Availability</span>
                                    <span className="text-green-400 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-current rounded-full animate-pulse" />
                                        Limited Allocation
                                    </span>
                                </div>
                            </div>

                            <div className="mb-10">
                                <label className="block text-sm tracking-widest text-white/50 mb-4 uppercase">Select Edition</label>
                                <div className="flex gap-4">
                                    {VARIANTS.map((v) => (
                                        <button
                                            key={v.id}
                                            onClick={() => setSelectedVariant(v)}
                                            className={cn(
                                                "w-12 h-12 rounded-full border-2 transition-all ring-offset-4 ring-offset-brand-black",
                                                selectedVariant.id === v.id ? "border-brand-ice ring-2 ring-brand-ice/50 scale-110" : "border-white/20 hover:border-white/50"
                                            )}
                                            style={{ backgroundColor: v.color }}
                                            title={v.name}
                                        />
                                    ))}
                                </div>
                                <p className="mt-4 text-sm text-brand-ice font-bold">{selectedVariant.name} Edition</p>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={added}
                                className={cn(
                                    "w-full py-4 px-8 text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-3",
                                    added ? "bg-green-500 text-black hover:bg-green-400" : "bg-white text-black hover:bg-brand-ice hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                                )}
                            >
                                {added ? (
                                    <>
                                        <Check className="w-5 h-5" /> Added to Config
                                    </>
                                ) : (
                                    <>
                                        <ShoppingBag className="w-5 h-5" /> Reserve Allocation
                                    </>
                                )}
                            </button>
                            <p className="mt-4 text-xs text-center text-white/30">
                                By clicking reserve, you agree to the pre-order terms. No payment required today.
                            </p>
                        </div>

                        <div className="flex flex-col justify-center items-center">
                            {/* Dynamic Preview Circle */}
                            <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border border-white/5 flex items-center justify-center relative">
                                <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
                                <div className="absolute inset-4 border border-dashed border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                                <div className="text-center">
                                    <p className="text-brand-ice text-6xl font-display mb-2">{bugattiData.stats[0].value.split(' ')[0]}</p>
                                    <p className="text-xs tracking-widest uppercase text-white/40">Top Speed (KM/H)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
