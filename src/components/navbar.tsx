"use client";

import { useEffect, useState } from "react";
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
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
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

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className={`text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-300 relative group ${scrolled ? "text-navy/60 hover:text-navy" : "text-white/70 hover:text-white"
                                    }`}
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-400" />
                            </Link>
                        ))}
                    </div>

                    {/* CTA + Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`hidden md:inline-flex px-5 py-2.5 text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 rounded ${scrolled
                                ? "bg-navy text-white hover:bg-navy-light"
                                : "bg-white text-navy hover:bg-white/90"
                                }`}
                        >
                            Real Estate School
                        </a>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`md:hidden p-2 ${scrolled ? "text-navy" : "text-white"}`}
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[99] bg-white pt-24 px-8 flex flex-col gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-2xl text-navy/80 hover:text-gold transition-colors border-b border-border pb-4 font-medium"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        className="mt-4 px-6 py-4 bg-navy text-white font-medium text-center tracking-widest uppercase text-sm rounded"
                    >
                        Real Estate School
                    </a>
                </div>
            )}
        </>
    );
}
