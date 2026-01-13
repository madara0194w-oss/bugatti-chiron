"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useResizeObserver } from "@/hooks/useResizeObserver";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { bugattiData } from "@/data/product";

interface CarCanvasSequenceProps {
    scrollYProgress: MotionValue<number>;
}

export default function CarCanvasSequence({
    scrollYProgress,
}: CarCanvasSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { size, ref: wrapperRef } = useResizeObserver<HTMLDivElement>();
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const totalFrames = bugattiData.totalFrames;
    const folderPath = bugattiData.folderPath;
    const ext = bugattiData.imageExtension;
    const prefix = bugattiData.imagePrefix;
    const padding = bugattiData.zeroPadding;
    const prefersReducedMotion = usePrefersReducedMotion();

    // Transform scroll progress to frame index
    const frameIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [1, totalFrames]
    );

    // Preload images
    useEffect(() => {
        if (typeof window === "undefined") return;

        const loadedImages: HTMLImageElement[] = new Array(totalFrames).fill(null);
        let loadedCount = 0;

        const loadImage = (index: number) => {
            const img = new Image();
            // Handle padding (e.g., 1 -> 0001)
            const indexStr = index.toString().padStart(padding, '0');
            const filename = `${prefix}${indexStr}.${ext}`;

            img.src = `${folderPath}/${filename}`;
            img.onload = () => {
                loadedImages[index - 1] = img;
                loadedCount++;
                setImagesLoaded((prev) => prev + 1);
            };

            // Basic fallback if error
            img.onerror = () => {
                console.warn(`Failed to load frame ${index}`);
            };
        };

        // Immediate load first 20 frames
        for (let i = 1; i <= 20; i++) {
            loadImage(i);
        }

        // Lazy load the rest with requestIdleCallback
        const loadRemaining = () => {
            let i = 21;
            const process = (deadline: IdleDeadline) => {
                while (deadline.timeRemaining() > 0 && i <= totalFrames) {
                    loadImage(i);
                    i++;
                }
                if (i <= totalFrames) {
                    // @ts-ignore
                    window.requestIdleCallback(process);
                } else {
                    setImages(loadedImages);
                }
            };

            // @ts-ignore
            if ('requestIdleCallback' in window) {
                // @ts-ignore
                window.requestIdleCallback(process);
            } else {
                // Fallback
                setTimeout(() => {
                    for (let j = 21; j <= totalFrames; j++) loadImage(j);
                }, 1000);
            }
        };

        if (totalFrames > 20) {
            loadRemaining();
        }

        // Cleanup not strictly necessary for simple image array but good practice
        return () => {
            setImages([]);
        };
    }, [totalFrames, folderPath]);

    // Render loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle Resize & DPI
        const dpr = window.devicePixelRatio || 1;
        // Set internal dimensions
        canvas.width = size.width * dpr;
        canvas.height = size.height * dpr;
        // Scale context
        ctx.scale(dpr, dpr);
        // Style dimensions handled by CSS (w-full h-full)

        const render = () => {
            if (!images || images.length === 0) return;

            let currentFrameIndex = Math.floor(frameIndex.get()) - 1;

            // Clamp
            if (currentFrameIndex < 0) currentFrameIndex = 0;
            if (currentFrameIndex >= totalFrames) currentFrameIndex = totalFrames - 1;

            // If reduced motion, stick to first frame
            if (prefersReducedMotion) {
                currentFrameIndex = 0;
            }

            const img = images[currentFrameIndex];

            // Clear locally
            ctx.clearRect(0, 0, size.width, size.height);

            if (img) {
                // "Contain" logic
                const hRatio = size.width / img.width;
                const vRatio = size.height / img.height;
                const ratio = Math.min(hRatio, vRatio);

                const centerShift_x = (size.width - img.width * ratio) / 2;
                const centerShift_y = (size.height - img.height * ratio) / 2;

                ctx.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
                );
            } else if (images[0]) {
                // Fallback to first loaded frame if current isn't ready
                // This might cause jumping, so maybe just wait?
                // Actually better to draw nothing or a loader?
                // Let's draw first frame if available
                const fallbackImg = images[0];
                const hRatio = size.width / fallbackImg.width;
                const vRatio = size.height / fallbackImg.height;
                const ratio = Math.min(hRatio, vRatio);

                const centerShift_x = (size.width - fallbackImg.width * ratio) / 2;
                const centerShift_y = (size.height - fallbackImg.height * ratio) / 2;

                ctx.drawImage(
                    fallbackImg,
                    0, 0, fallbackImg.width, fallbackImg.height,
                    centerShift_x, centerShift_y, fallbackImg.width * ratio, fallbackImg.height * ratio
                );
            }
        };

        // Subscribe to motion value changes
        const unsubscribe = frameIndex.on("change", () => {
            requestAnimationFrame(render);
        });

        // Initial draw
        requestAnimationFrame(render);

        return () => unsubscribe();
    }, [size, images, frameIndex, prefersReducedMotion, totalFrames]);

    return (
        <div ref={wrapperRef} className="w-full h-full relative flex items-center justify-center">
            {imagesLoaded < 20 && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="text-white text-xs tracking-widest uppercase animate-pulse">
                        Loading Experience...
                    </div>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="block max-w-full max-h-full w-full h-full object-contain"
                style={{ width: "100%", height: "100%" }}
            />
        </div>
    );
}
