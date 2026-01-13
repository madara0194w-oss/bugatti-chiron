import Navbar from "@/components/Navbar";
import CarScrollExperience from "@/components/CarScrollExperience";
import DetailsSections from "@/components/DetailsSections";
import BuyNowSection from "@/components/BuyNowSection";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="bg-brand-black min-h-screen selection:bg-brand-blue selection:text-white">
            <Navbar />

            {/* Hero Header - Positioned absolutely over the first part of the scroll experience if we want, 
          OR we can let the ScrollExperience handle the first view. 
          Given the scrollytelling nature, the ScrollExperience starts at the top. 
          We just need a hero overlay title that fades out. */}

            {/* Introduction Wrapper */}
            <section className="relative z-10">
                <div className="absolute top-0 left-0 w-full h-screen pointer-events-none flex flex-col items-center justify-center z-20">
                    <div className="text-center space-y-6 mix-blend-difference">
                        <h1 className="text-5xl md:text-8xl font-display font-medium tracking-tight text-white drop-shadow-2xl">
                            CHIRON <span className="text-brand-ice">SUPER SPORT</span>
                        </h1>
                        <p className="text-sm md:text-base tracking-[0.4em] uppercase text-white/80">
                            The Ultimate Grand Tourisme
                        </p>
                    </div>
                </div>
            </section>

            {/* The Core Experience */}
            <CarScrollExperience />

            {/* Content Flow */}
            <div className="relative z-10 bg-brand-black shadow-[0_-50px_100px_rgba(0,0,0,1)]">
                <DetailsSections />
                <BuyNowSection />
                <Footer />
            </div>
        </main>
    );
}
