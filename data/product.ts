export interface ProductStats {
    label: string;
    value: string;
}

export interface ContentSection {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    image?: string;
    align: "left" | "right";
}

export interface BugattiProduct {
    id: string;
    name: string;
    tagline: string;
    price: string;
    description: string;
    folderPath: string;
    imageExtension: string; // e.g., "png"
    imagePrefix: string;    // e.g., "frame_"
    zeroPadding: number;    // e.g., 4 for "0001"
    totalFrames: number;
    themeColor: string;
    features: string[];
    stats: ProductStats[];
    sections: ContentSection[];
}

export const bugattiData: BugattiProduct = {
    id: "bugatti-chiron-ss",
    name: "BUGATTI CHIRON SUPER SPORT",
    tagline: "THE ULTIMATE GRAND TOURISME",
    price: "Request Price",
    description:
        "The Chiron Super Sport is the quintessence of luxury and speed. A hyper sports car that combines high top speed with absolute luxury and comfort.",
    folderPath: "/images/bugatti",
    imageExtension: "png",
    imagePrefix: "ezgif-frame-",
    zeroPadding: 3,
    totalFrames: 200,
    themeColor: "#002855",
    features: [
        "Longtail Aerodynamics",
        "W16 8.0L Quad-Turbo",
        "Luxury Craftsmanship",
    ],
    stats: [
        { label: "Top Speed", value: "440 km/h" },
        { label: "Power", value: "1,600 PS" },
        { label: "0-100 km/h", value: "2.4 s" },
    ],
    sections: [
        {
            id: "aerodynamics",
            title: "FORM FOLLOWS PERFORMANCE",
            subtitle: "Aerodynamics",
            description:
                "Every surface of the Chiron Super Sport is designed for high speed. The extended rear 'longtail' keeps the laminar flow attached to the bodywork for as long as possible, significantly reducing aerodynamic drag.",
            align: "left",
            image: "/images/bugatti/ezgif-frame-001.png",
        },
        {
            id: "performance",
            title: "THE HEART OF THE BEAST",
            subtitle: "Performance",
            description:
                "Powered by the legendary 8.0-liter W16 engine, producing 1,600 PS. The turbochargers, oil pump, and cylinder head with valve train have been optimized for extreme performance.",
            align: "right",
            image: "/images/bugatti/ezgif-frame-044.png",
        },
        {
            id: "craft",
            title: "BESPOKE LUXURY",
            subtitle: "Craftsmanship",
            description:
                "Inside, the Chiron Super Sport is a sanctuary of fine leather, carbon fiber, and polished aluminum. Every detail is customizable, creating a unique masterpiece for each owner.",
            align: "left",
            image: "/images/bugatti/ezgif-frame-087.png",
        },
    ],
};
