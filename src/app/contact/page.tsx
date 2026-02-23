"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

const contactInfo = [
    {
        icon: MapPin,
        label: "Address",
        items: ["13780 International Drive S.", "Orlando, Florida 32821 – USA"],
    },
    {
        icon: Mail,
        label: "Email",
        items: ["info@unitedshares.com", "investors@unitedshares.com"],
        links: ["mailto:info@unitedshares.com", "mailto:investors@unitedshares.com"],
    },
    {
        icon: Phone,
        label: "Phone",
        items: ["+1 407 996 1290", "+1 407 777 3334"],
        links: ["tel:+14079961290", "tel:+14077773334"],
    },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "", phone: "", email: "", subject: "", company: "", message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = `mailto:info@unitedshares.com?subject=${encodeURIComponent(formData.subject || "Contact Inquiry")}&body=${encodeURIComponent(
            `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\n${formData.message}`
        )}`;
    };

    return (
        <main className="min-h-screen bg-obsidian text-pearl font-sans selection:bg-gold selection:text-obsidian">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-[#0A0A0A] to-obsidian" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-[0.3em] uppercase text-xs font-medium">Get In Touch</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>

                        <h1 className="font-serif text-5xl md:text-7xl text-pearl leading-[1.1] mb-6">
                            Contact <span className="text-gold italic">Us</span>
                        </h1>

                        <p className="text-pearl/50 text-lg font-light max-w-xl mx-auto">
                            Our team of experienced professionals is ready to provide you with the guidance and support you need.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info + Map */}
            <section className="py-20 border-t border-pearl/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Details */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="font-serif text-3xl text-pearl mb-2">
                                United Shares <span className="text-gold italic">Contact Details</span>
                            </h2>
                            <p className="text-pearl/40 font-light mb-10">
                                Our team of experienced professionals is ready to provide you with the guidance and support you need!
                            </p>

                            <div className="space-y-8">
                                {contactInfo.map((info) => (
                                    <div key={info.label} className="flex gap-5">
                                        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                                            <info.icon className="w-5 h-5 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="text-pearl/30 text-xs tracking-widest uppercase font-medium mb-2">{info.label}</h3>
                                            {info.items.map((item, idx) => (
                                                info.links ? (
                                                    <a
                                                        key={idx}
                                                        href={info.links[idx]}
                                                        className="block text-pearl/70 font-light hover:text-gold transition-colors duration-300"
                                                    >
                                                        {item}
                                                    </a>
                                                ) : (
                                                    <p key={idx} className="text-pearl/70 font-light">{item}</p>
                                                )
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div className="mt-10 pt-8 border-t border-pearl/5">
                                <h3 className="text-pearl/30 text-xs tracking-widest uppercase font-medium mb-4">Follow Us</h3>
                                <div className="flex gap-3">
                                    {[
                                        { name: "Instagram", url: "https://www.instagram.com/unitedshares_official/" },
                                        { name: "Facebook", url: "https://www.facebook.com/unitedsharesofficial" },
                                        { name: "LinkedIn", url: "https://www.linkedin.com/company/united-shares/" },
                                        { name: "YouTube", url: "https://www.youtube.com/@unitedshares4469" },
                                    ].map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-pearl/5 border border-pearl/8 rounded-lg px-4 py-2 text-pearl/40 text-xs tracking-wider hover:border-gold/30 hover:text-gold transition-all duration-300"
                                        >
                                            {social.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Google Map */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="bg-[#0A0A0A] border border-pearl/8 rounded-2xl overflow-hidden h-full min-h-[400px]">
                                <iframe
                                    src="https://maps.google.com/maps?q=13780+International+Drive+S,+Orlando,+FL+32821&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: "400px", filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="United Shares Office Location"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-24 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Reach Out</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Don&apos;t hesitate to <span className="text-gold italic">contact us</span>
                        </h2>
                        <p className="text-pearl/50 font-light max-w-xl mx-auto">
                            We are committed to helping you achieve your goals and are just a message or call away.
                            Reach out to us, and let&apos;s start a conversation that can lead to your real estate success.
                        </p>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        onSubmit={handleSubmit}
                        className="bg-[#0A0A0A] border border-pearl/8 rounded-2xl p-8 md:p-12 space-y-6 relative"
                    >
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent rounded-t-2xl" />

                        {/* Row 1: Name, Phone, Email */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { key: "name", label: "Name", type: "text" },
                                { key: "phone", label: "Phone", type: "tel" },
                                { key: "email", label: "Email", type: "email" },
                            ].map((field) => (
                                <div key={field.key}>
                                    <label className="text-pearl/30 text-xs tracking-widest uppercase block mb-2">{field.label}</label>
                                    <input
                                        type={field.type}
                                        value={formData[field.key as keyof typeof formData]}
                                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                        className="w-full bg-obsidian border border-pearl/10 rounded-xl px-5 py-3.5 text-pearl font-light text-sm placeholder-pearl/20 focus:border-gold/40 focus:outline-none transition-colors duration-300"
                                        placeholder={field.label}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Row 2: Subject, Company */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { key: "subject", label: "Subject", type: "text" },
                                { key: "company", label: "Company", type: "text" },
                            ].map((field) => (
                                <div key={field.key}>
                                    <label className="text-pearl/30 text-xs tracking-widest uppercase block mb-2">{field.label}</label>
                                    <input
                                        type={field.type}
                                        value={formData[field.key as keyof typeof formData]}
                                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                        className="w-full bg-obsidian border border-pearl/10 rounded-xl px-5 py-3.5 text-pearl font-light text-sm placeholder-pearl/20 focus:border-gold/40 focus:outline-none transition-colors duration-300"
                                        placeholder={field.label}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Row 3: Message */}
                        <div>
                            <label className="text-pearl/30 text-xs tracking-widest uppercase block mb-2">Message</label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                rows={5}
                                className="w-full bg-obsidian border border-pearl/10 rounded-xl px-5 py-3.5 text-pearl font-light text-sm placeholder-pearl/20 focus:border-gold/40 focus:outline-none transition-colors duration-300 resize-none"
                                placeholder="How can we help you?"
                            />
                        </div>

                        <button
                            type="submit"
                            className="inline-flex items-center gap-3 bg-gold text-obsidian px-10 py-4 rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold/90 transition-all duration-300 w-full justify-center md:w-auto"
                        >
                            <Send className="w-4 h-4" />
                            Send My Message
                        </button>
                    </motion.form>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
