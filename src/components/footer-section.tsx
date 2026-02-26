"use client";

import { Youtube, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function FooterSection() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleNewsletter = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail("");
            setTimeout(() => setSubscribed(false), 4000);
        }
    };

    return (
        <footer id="footer" className="relative pt-20 pb-10 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-pool-sunset.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-navy-dark/95" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">

                    {/* Brand & Address */}
                    <div className="lg:col-span-1">
                        <h2 className="font-serif text-2xl text-white mb-6">United Shares</h2>
                        <p className="text-white/50 font-light text-sm leading-loose mb-6">
                            13780 International Drive S.<br />
                            Orlando, Florida 32821 – USA
                        </p>
                        <a href="mailto:info@unitedshares.com" className="block text-white/50 font-light text-sm mb-2 hover:text-gold transition-colors">
                            info@unitedshares.com
                        </a>
                        <a href="tel:+14079961290" className="block text-white/50 font-light text-sm mb-2 hover:text-gold transition-colors">
                            +1 407 996 1290
                        </a>
                        <a href="tel:+14077773334" className="block text-white/50 font-light text-sm hover:text-gold transition-colors">
                            +1 407 777 3334
                        </a>
                    </div>

                    {/* Links: Menu */}
                    <div>
                        <h4 className="text-white tracking-widest uppercase text-xs font-semibold mb-6">Menu</h4>
                        <ul className="space-y-4 text-sm font-light text-white/40">
                            <li><Link href="/brokerage" className="hover:text-white transition-colors">Real Estate Brokerage</Link></li>
                            <li><Link href="/investments" className="hover:text-white transition-colors">Investments</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Links: Join Us */}
                    <div>
                        <h4 className="text-white tracking-widest uppercase text-xs font-semibold mb-6">Join Us</h4>
                        <ul className="space-y-4 text-sm font-light text-white/40">
                            <li><Link href="/careers" className="hover:text-white transition-colors">Become Our Agent</Link></li>
                            <li><Link href="/brokerage" className="hover:text-white transition-colors">Brokerage</Link></li>
                            <li><a href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Real Estate School</a></li>
                        </ul>

                        <h4 className="text-white tracking-widest uppercase text-xs font-semibold mb-4 mt-8">Legal</h4>
                        <ul className="space-y-3 text-sm font-light text-white/40">
                            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white tracking-widest uppercase text-xs font-semibold mb-6">Newsletter</h4>
                        <p className="text-white/50 font-light text-sm mb-4">
                            Sign up for investment updates, new listings, and market insights.
                        </p>
                        <form onSubmit={handleNewsletter}>
                            <div className="flex items-center bg-white/5 border border-white/15 rounded-lg p-1 hover:border-white/30 transition-colors focus-within:border-gold/50">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email Address"
                                    required
                                    className="bg-transparent text-sm w-full px-4 text-white focus:outline-none placeholder:text-white/30"
                                />
                                <button type="submit" className="bg-gold p-2.5 text-white rounded-md hover:bg-gold-light transition-colors flex-shrink-0">
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                            {subscribed && (
                                <p className="text-gold text-xs mt-2">Thank you for subscribing!</p>
                            )}
                        </form>

                        {/* Orlando Regional MLS Affiliation */}
                        <p className="text-white/20 text-[10px] mt-6 tracking-wider uppercase">
                            Affiliated with Orlando Regional MLS
                        </p>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs font-light text-white/30 gap-4">
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                        <p>© {new Date().getFullYear()} United Shares Real Estate. All rights reserved.</p>
                        <span className="hidden sm:block">|</span>
                        <p>Equal Housing Opportunity</p>
                    </div>

                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        <a href="https://www.instagram.com/unitedshares_official/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        </a>
                        <a href="https://www.facebook.com/unitedsharesofficial" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <Facebook className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        </a>
                        <a href="https://www.linkedin.com/company/united-shares/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        </a>
                        <a href="https://www.youtube.com/@unitedshares4469" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                            <Youtube className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
