"use client";

import { MapPin, Mail, Phone, Send, Calendar, MessageCircle } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";
import SilkBackground from "@/components/silk-background";
import { FadeIn, SlideIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider, ScaleIn } from "@/components/animations";

const contactInfo = [
    { icon: MapPin, label: "Address", items: ["13780 International Drive S.", "Orlando, Florida 32821 – USA"] },
    { icon: Mail, label: "Email", items: ["info@unitedshares.com", "investors@unitedshares.com"], links: ["mailto:info@unitedshares.com", "mailto:investors@unitedshares.com"] },
    { icon: Phone, label: "Phone", items: ["+1 407 996 1290", "+1 407 777 3334"], links: ["tel:+14079961290", "tel:+14077773334"] },
    { icon: MessageCircle, label: "WhatsApp", items: ["+1 407 996 1290"], links: ["https://wa.me/14079961290?text=Hello%2C%20I%27m%20interested%20in%20learning%20more%20about%20United%20Shares."] },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: "", phone: "", email: "", subject: "", company: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = `mailto:info@unitedshares.com?subject=${encodeURIComponent(formData.subject || "Contact Inquiry")}&body=${encodeURIComponent(`Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\n${formData.message}`)}`;
    };

    return (
        <main className="min-h-screen text-navy font-sans">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="dark" />
                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="gradient-text tracking-[0.2em] uppercase text-sm font-bold">Get In Touch</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>
                    <h1 className="font-serif text-4xl md:text-6xl text-white leading-[1.1] mb-8">
                        Let&apos;s Start a <span className="gradient-text" style={{ WebkitTextFillColor: "transparent" }}>Conversation</span>
                    </h1>
                    <p className="text-white/70 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                        Whether you&apos;re ready to invest, explore properties, or just want to chat about opportunities — we&apos;re all ears.
                    </p>
                </div>
            </section>

            {/* Contact Info */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="light" />
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info) => (
                            <div key={info.label} className="bg-white/80 backdrop-blur-sm border border-border rounded-xl p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/5 flex items-center justify-center mb-4 group-hover:animate-wiggle">
                                    <info.icon className="w-5 h-5 text-gold" />
                                </div>
                                <h3 className="font-serif text-lg text-navy mb-3">{info.label}</h3>
                                {info.items.map((item, i) => (
                                    info.links ? (
                                        <a key={i} href={info.links[i]} className="block text-medium-gray text-sm font-light hover:text-gold transition-colors mb-1">{item}</a>
                                    ) : (
                                        <p key={i} className="text-medium-gray text-sm font-light mb-1">{item}</p>
                                    )
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Schedule */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="dark" />
                <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
                    <Calendar className="w-12 h-12 text-gold mx-auto mb-6" />
                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">Schedule a Meeting</h2>
                    <p className="text-white/60 font-light text-lg leading-relaxed mb-10">
                        Let&apos;s discuss your investment goals face-to-face. Our team is ready to explore opportunities with you.
                    </p>
                    <a href="mailto:info@unitedshares.com?subject=Meeting%20Request" className="inline-flex items-center gap-3 bg-gradient-to-r from-gold to-gold-light text-navy px-10 py-4 rounded-xl text-sm font-bold tracking-wider uppercase btn-glow">
                        <Mail className="w-4 h-4" /> Request a Meeting
                    </a>
                </div>
            </section>

            {/* Contact Form */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="light" />
                <div className="relative z-10 max-w-4xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">Send Us a Message</h2>
                        <p className="text-medium-gray font-light max-w-xl mx-auto">
                            Fill out the form below and our team will get back to you within 24 hours.
                        </p>
                    </div>
                    <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 space-y-6 shadow-lg">
                        <div className="h-1 bg-gradient-to-r from-gold to-gold-light rounded-t-2xl -mt-8 md:-mt-12 -mx-8 md:-mx-12 mb-8 rounded-b-none" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { key: "name", label: "Full Name", type: "text" },
                                { key: "phone", label: "Phone", type: "tel" },
                                { key: "email", label: "Email", type: "email" },
                                { key: "subject", label: "Subject", type: "text" },
                                { key: "company", label: "Company", type: "text" },
                            ].map((field) => (
                                <div key={field.key}>
                                    <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">{field.label}</label>
                                    <input type={field.type} value={formData[field.key as keyof typeof formData]} onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })} className="w-full bg-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/10 transition-all duration-300" placeholder={field.label} />
                                </div>
                            ))}
                        </div>
                        <div>
                            <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">Message</label>
                            <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={5} className="w-full bg-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/10 transition-all duration-300 resize-none" placeholder="Tell us what you're looking for..." />
                        </div>
                        <button type="submit" className="inline-flex items-center gap-3 bg-gradient-to-r from-gold to-gold-light text-navy px-10 py-4 rounded-xl text-sm font-bold tracking-wider uppercase btn-glow w-full justify-center md:w-auto">
                            <Send className="w-4 h-4" /> Send Message
                        </button>
                    </form>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
