"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuOpen]);

    return (
        <nav
            ref={menuRef}
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled
                ? "bg-white shadow-md border-b border-border"
                : "bg-white/0"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <Image
                        src="/logo-crest.png"
                        alt="United Shares"
                        width={160}
                        height={50}
                        className="h-12 w-auto object-contain"
                        priority
                    />
                </Link>

                {/* Hamburger Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`p-2 transition-colors duration-300 ${scrolled || menuOpen ? "text-navy" : "text-white"
                        }`}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                >
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Dropdown Panel */}
            <div
                className={`absolute top-full left-0 right-0 bg-white shadow-xl border-b border-border transition-all duration-400 ease-in-out origin-top ${menuOpen
                    ? "opacity-100 scale-y-100 translate-y-0"
                    : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-1">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="group flex items-center gap-3 py-3 border-b border-border/50 last:border-none"
                                style={{ animationDelay: `${index * 40}ms` }}
                            >
                                <span className="text-gold/40 text-[10px] font-mono">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="text-navy/70 text-sm font-medium tracking-wide uppercase group-hover:text-gold transition-colors duration-300">
                                    {link.label}
                                </span>
                            </Link>
                        ))}
                    </div>

                    {/* Bottom Row */}
                    <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-6 text-medium-gray text-xs tracking-wider">
                            <a href="mailto:info@unitedshares.com" className="hover:text-gold transition-colors">info@unitedshares.com</a>
                            <a href="tel:+14079961290" className="hover:text-gold transition-colors">+1 407 996 1290</a>
                        </div>
                        <a
                            href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="px-6 py-2.5 bg-navy text-white text-xs font-medium tracking-widest uppercase rounded hover:bg-navy-light transition-all duration-300"
                        >
                            Real Estate School
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
