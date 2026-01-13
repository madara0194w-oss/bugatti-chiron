export default function Footer() {
    return (
        <footer className="bg-brand-charcoal border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="font-display text-4xl mb-6">BUGATTI</h2>
                        <p className="text-white/60 max-w-md mb-8">
                            The Bugatti Chiron Super Sport is a masterpiece of engineering and
                            design. A tribute to the history of the brand and a vision of the
                            future.
                        </p>
                        <div className="flex gap-4">
                            <input
                                type="email"
                                placeholder="Newsletter"
                                className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full max-w-xs focus:outline-none focus:border-brand-ice/50 transition-colors"
                            />
                            <button className="text-sm font-bold tracking-wider uppercase border-b border-white hover:border-brand-ice hover:text-brand-ice transition-colors pb-1">
                                Subscribe
                            </button>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold tracking-widest text-sm mb-6 uppercase">
                            Models
                        </h3>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li>Chiron Super Sport</li>
                            <li>Chiron Pur Sport</li>
                            <li>W16 Mistral</li>
                            <li>Bolide</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold tracking-widest text-sm mb-6 uppercase">
                            Contact
                        </h3>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li>Careers</li>
                            <li>Press</li>
                            <li>Lifestyle</li>
                            <li>Brand Centre</li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
                    <p>© {new Date().getFullYear()} Bugatti Automobiles S.A.S.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <span>Privacy Policy</span>
                        <span>Legal Notice</span>
                        <span>Cookie Settings</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
