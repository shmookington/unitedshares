"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("us-cookie-consent");
        if (!consent) {
            const timer = setTimeout(() => setVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const accept = () => {
        localStorage.setItem("us-cookie-consent", "accepted");
        setVisible(false);
    };

    const decline = () => {
        localStorage.setItem("us-cookie-consent", "declined");
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[95] p-4 md:p-6">
            <div className="max-w-4xl mx-auto bg-navy-dark border border-white/10 rounded-xl p-6 md:flex md:items-center md:gap-6 shadow-2xl">
                <div className="flex-1 mb-4 md:mb-0">
                    <p className="text-white/80 text-sm font-light leading-relaxed">
                        We use cookies to enhance your experience, analyze site traffic, and serve personalized content.
                        By continuing to use this site, you agree to our{" "}
                        <Link href="/privacy" className="text-gold underline underline-offset-2 hover:text-gold-light">Privacy Policy</Link>.
                    </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                    <button
                        onClick={decline}
                        className="px-5 py-2.5 text-white/50 text-xs tracking-wider uppercase font-medium hover:text-white transition-colors"
                    >
                        Decline
                    </button>
                    <button
                        onClick={accept}
                        className="px-6 py-2.5 bg-gold text-white text-xs tracking-wider uppercase font-medium rounded hover:bg-gold-light transition-colors"
                    >
                        Accept All
                    </button>
                </div>
            </div>
        </div>
    );
}
