"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Brokerage", href: "/brokerage" },
    { label: "Investments", href: "/investments" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${scrolled
                    ? "bg-obsidian/80 backdrop-blur-xl border-b border-pearl/5 shadow-2xl"
                    : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-3 group">
                        <Image
                            src="/logo-crest.png"
                            alt="United Shares"
                            width={160}
                            height={50}
                            className="h-12 w-auto object-contain"
                            priority
                        />
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-pearl/50 hover:text-pearl text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
                            </a>
                        ))}
                    </div>

                    {/* CTA + Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden md:inline-flex px-5 py-2 border border-gold/60 text-gold text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold hover:text-obsidian transition-all duration-300"
                        >
                            Real Estate School
                        </a>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden text-pearl p-2"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[99] bg-obsidian/95 backdrop-blur-xl pt-24 px-8 flex flex-col gap-8"
                    >
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                                className="font-serif text-3xl text-pearl/80 hover:text-gold transition-colors border-b border-pearl/5 pb-4"
                            >
                                {link.label}
                            </motion.a>
                        ))}
                        <a
                            href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileOpen(false)}
                            className="mt-4 px-6 py-4 bg-gold text-obsidian font-sans font-medium text-center tracking-widest uppercase text-sm"
                        >
                            Real Estate School
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
