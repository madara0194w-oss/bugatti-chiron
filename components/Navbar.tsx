"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/cn";
import { ShoppingBag } from "lucide-react";
import { getCart } from "@/lib/cart";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const [cartCount, setCartCount] = useState(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    useEffect(() => {
        // Initial cart load
        setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));

        const handleCartUpdate = () => {
            setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
        };

        window.addEventListener("cart-updated", handleCartUpdate);
        return () => window.removeEventListener("cart-updated", handleCartUpdate);
    }, []);

    return (
        <motion.nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-brand-black/80 backdrop-blur-md border-white/10 py-4"
                    : "bg-transparent border-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <span className="font-display font-bold text-2xl tracking-widest text-white">
                        BUGATTI
                    </span>
                </div>

                <div className="flex items-center gap-6">
                    <button className="hidden md:block text-sm tracking-wider hover:text-brand-ice transition-colors">
                        MODELS
                    </button>
                    <button className="hidden md:block text-sm tracking-wider hover:text-brand-ice transition-colors">
                        BRAND
                    </button>
                    <div className="h-4 w-px bg-white/20 hidden md:block" />
                    <button
                        onClick={() => {
                            const el = document.getElementById("buy-now");
                            el?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex items-center gap-2 text-sm tracking-wider hover:text-brand-ice transition-colors"
                    >
                        <ShoppingBag className="w-4 h-4" />
                        <span>({cartCount})</span>
                    </button>
                    <button className="bg-white text-black px-6 py-2 text-xs font-bold tracking-widest hover:bg-brand-ice transition-colors uppercase">
                        Start Configuration
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
