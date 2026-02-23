"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function FooterSection() {
    return (
        <footer id="footer" className="bg-[#030303] pt-24 pb-12 border-t border-pearl/5 relative overflow-hidden">

            {/* Decorative Top Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-burgundy/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 border-b border-pearl/5 pb-20">

                    {/* Brand & Address */}
                    <div className="lg:col-span-1">
                        <div className="mb-6 opacity-80">
                            {/* Fallback to text if logo not found, but we should have public/logo.png */}
                            <h2 className="font-serif text-2xl text-gold">United Shares</h2>
                        </div>
                        <p className="text-pearl/50 font-light text-sm leading-loose mb-6">
                            13780 International Drive S.<br />
                            Orlando, Florida 32821 – USA
                        </p>
                        <p className="text-pearl/50 font-light text-sm mb-2 hover:text-gold transition-colors cursor-pointer">
                            info@unitedshares.com
                        </p>
                        <p className="text-pearl/50 font-light text-sm hover:text-gold transition-colors cursor-pointer">
                            +1 407 996 1290
                        </p>
                    </div>

                    {/* Links: Menu */}
                    <div>
                        <h4 className="font-sans text-pearl tracking-widest uppercase text-xs font-medium mb-6">Menu</h4>
                        <ul className="space-y-4 text-sm font-light text-pearl/40">
                            <li className="hover:text-pearl transition-colors cursor-pointer">Real Estate Brokerage</li>
                            <li className="hover:text-pearl transition-colors cursor-pointer">Investments</li>
                            <li className="hover:text-pearl transition-colors cursor-pointer">About Us</li>
                            <li className="hover:text-pearl transition-colors cursor-pointer">FAQ</li>
                            <li className="hover:text-pearl transition-colors cursor-pointer">Contact Us</li>
                        </ul>
                    </div>

                    {/* Links: Join Us */}
                    <div>
                        <h4 className="font-sans text-pearl tracking-widest uppercase text-xs font-medium mb-6">Join Us</h4>
                        <ul className="space-y-4 text-sm font-light text-pearl/40">
                            <li className="hover:text-pearl transition-colors cursor-pointer">Become Our Agent</li>
                            <li className="hover:text-pearl transition-colors cursor-pointer">Brokerage</li>
                            <li className="hover:text-pearl transition-colors cursor-pointer">Real Estate School</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-sans text-pearl tracking-widest uppercase text-xs font-medium mb-6">Newsletter</h4>
                        <p className="text-pearl/50 font-light text-sm mb-4">
                            Sign up for our newsletter to get information, news & insight.
                        </p>
                        <div className="flex items-center bg-obsidian border border-pearl/10 rounded-lg p-1 hover:border-gold/30 transition-colors focus-within:border-gold/50">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-transparent text-sm w-full px-4 text-pearl focus:outline-none placeholder:text-pearl/30"
                            />
                            <button className="bg-gold p-2 text-obsidian rounded-md hover:bg-pearl transition-colors">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs font-light text-pearl/30">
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
