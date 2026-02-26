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
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [menuOpen]);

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
                    <Link href="/" className="flex items-center gap-3 relative z-[110]">
                        <Image
                            src="/logo-crest.png"
                            alt="United Shares"
                            width={160}
                            height={50}
                            className="h-12 w-auto object-contain"
                            priority
                        />
                    </Link>

                    {/* Hamburger Button — always visible */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className={`relative z-[110] p-2 transition-colors duration-300 ${menuOpen
                            ? "text-navy"
                            : scrolled ? "text-navy" : "text-white"
                            }`}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                    >
                        {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Full-Screen Menu Overlay */}
            <div
                className={`fixed inset-0 z-[105] bg-white transition-all duration-500 ease-in-out flex flex-col ${menuOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                    }`}
            >
                <div className="flex-1 flex flex-col justify-center items-center gap-2 px-8">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-3xl md:text-5xl font-serif text-navy/80 hover:text-gold transition-all duration-300 py-3 relative group"
                            style={{ transitionDelay: menuOpen ? `${index * 60}ms` : "0ms" }}
                        >
                            {link.label}
                            <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-400" />
                        </Link>
                    ))}

                    <a
                        href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMenuOpen(false)}
                        className="mt-8 px-8 py-4 bg-navy text-white font-medium tracking-widest uppercase text-sm rounded hover:bg-navy-light transition-all duration-300"
                    >
                        Real Estate School
                    </a>
                </div>

                {/* Bottom Contact Info */}
                <div className="px-8 pb-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-medium-gray text-xs tracking-wider">
                    <a href="mailto:info@unitedshares.com" className="hover:text-gold transition-colors">info@unitedshares.com</a>
                    <span className="hidden sm:block">|</span>
                    <a href="tel:+14079961290" className="hover:text-gold transition-colors">+1 407 996 1290</a>
                </div>
            </div>
        </>
    );
}
