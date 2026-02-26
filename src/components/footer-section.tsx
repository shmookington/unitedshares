"use client";

import { Youtube, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FooterSection() {
    return (
        <footer id="footer" className="bg-navy-dark pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">

                    {/* Brand & Address */}
                    <div className="lg:col-span-1">
                        <h2 className="font-serif text-2xl text-white mb-6">United Shares</h2>
                        <p className="text-white/50 font-light text-sm leading-loose mb-6">
                            13780 International Drive S.<br />
                            Orlando, Florida 32821 – USA
                        </p>
                        <p className="text-white/50 font-light text-sm mb-2 hover:text-gold transition-colors cursor-pointer">
                            info@unitedshares.com
                        </p>
                        <p className="text-white/50 font-light text-sm hover:text-gold transition-colors cursor-pointer">
                            +1 407 996 1290
                        </p>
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
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white tracking-widest uppercase text-xs font-semibold mb-6">Newsletter</h4>
                        <p className="text-white/50 font-light text-sm mb-4">
                            Sign up for our newsletter to get information, news & insight.
                        </p>
                        <div className="flex items-center bg-white/5 border border-white/15 rounded-lg p-1 hover:border-white/30 transition-colors focus-within:border-gold/50">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-transparent text-sm w-full px-4 text-white focus:outline-none placeholder:text-white/30"
                            />
                            <button className="bg-gold p-2.5 text-white rounded-md hover:bg-gold-light transition-colors">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs font-light text-white/30">
                    <p>© {new Date().getFullYear()} United Shares Real Estate. All rights reserved.</p>

                    <div className="flex items-center gap-6 mt-6 md:mt-0">
                        <Instagram className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        <Facebook className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        <Linkedin className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                        <Youtube className="w-4 h-4 hover:text-gold transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
