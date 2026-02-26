"use client";

import { MapPin, Mail, Phone, Send } from "lucide-react";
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
        <main className="min-h-screen bg-white text-navy font-sans">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-16 bg-off-white">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold">Get In Touch</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>

                    <h1 className="font-serif text-4xl md:text-6xl text-navy leading-[1.1] mb-6">
                        Contact <span className="text-gold">Us</span>
                    </h1>

                    <p className="text-medium-gray text-lg font-light max-w-xl mx-auto">
                        Our team of experienced professionals is ready to provide you with the guidance and support you need.
                    </p>
                </div>
            </section>

            {/* Contact Info + Map */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Details */}
                        <div>
                            <h2 className="font-serif text-3xl text-navy mb-2">
                                United Shares <span className="text-gold">Contact Details</span>
                            </h2>
                            <p className="text-medium-gray font-light mb-10">
                                Our team of experienced professionals is ready to provide you with the guidance and support you need!
                            </p>

                            <div className="space-y-8">
                                {contactInfo.map((info) => (
                                    <div key={info.label} className="flex gap-5">
                                        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                                            <info.icon className="w-5 h-5 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="text-medium-gray text-xs tracking-widest uppercase font-medium mb-2">{info.label}</h3>
                                            {info.items.map((item, idx) => (
                                                info.links ? (
                                                    <a
                                                        key={idx}
                                                        href={info.links[idx]}
                                                        className="block text-navy/70 font-light hover:text-gold transition-colors duration-300"
                                                    >
                                                        {item}
                                                    </a>
                                                ) : (
                                                    <p key={idx} className="text-navy/70 font-light">{item}</p>
                                                )
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div className="mt-10 pt-8 border-t border-border">
                                <h3 className="text-medium-gray text-xs tracking-widest uppercase font-medium mb-4">Follow Us</h3>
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
                                            className="bg-off-white border border-border rounded-lg px-4 py-2 text-navy/50 text-xs tracking-wider font-medium hover:border-gold/30 hover:text-gold transition-all duration-300"
                                        >
                                            {social.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Google Map */}
                        <div className="bg-off-white border border-border rounded-2xl overflow-hidden h-full min-h-[400px]">
                            <iframe
                                src="https://maps.google.com/maps?q=13780+International+Drive+S,+Orlando,+FL+32821&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: "400px" }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="United Shares Office Location"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-24 bg-off-white">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Reach Out</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">
                            Don&apos;t hesitate to <span className="text-gold">contact us</span>
                        </h2>
                        <p className="text-medium-gray font-light max-w-xl mx-auto">
                            We are committed to helping you achieve your goals and are just a message or call away.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="bg-white border border-border rounded-2xl p-8 md:p-12 space-y-6 shadow-sm"
                    >
                        <div className="h-1 bg-gold rounded-t-2xl -mt-8 md:-mt-12 -mx-8 md:-mx-12 mb-8 rounded-b-none" />

                        {/* Row 1 */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { key: "name", label: "Name", type: "text" },
                                { key: "phone", label: "Phone", type: "tel" },
                                { key: "email", label: "Email", type: "email" },
                            ].map((field) => (
                                <div key={field.key}>
                                    <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">{field.label}</label>
                                    <input
                                        type={field.type}
                                        value={formData[field.key as keyof typeof formData]}
                                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                        className="w-full bg-off-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-navy/40 focus:outline-none focus:ring-2 focus:ring-navy/10 transition-all duration-300"
                                        placeholder={field.label}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { key: "subject", label: "Subject", type: "text" },
                                { key: "company", label: "Company", type: "text" },
                            ].map((field) => (
                                <div key={field.key}>
                                    <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">{field.label}</label>
                                    <input
                                        type={field.type}
                                        value={formData[field.key as keyof typeof formData]}
                                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                        className="w-full bg-off-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-navy/40 focus:outline-none focus:ring-2 focus:ring-navy/10 transition-all duration-300"
                                        placeholder={field.label}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Row 3 */}
                        <div>
                            <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">Message</label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                rows={5}
                                className="w-full bg-off-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-navy/40 focus:outline-none focus:ring-2 focus:ring-navy/10 transition-all duration-300 resize-none"
                                placeholder="How can we help you?"
                            />
                        </div>

                        <button
                            type="submit"
                            className="inline-flex items-center gap-3 bg-navy text-white px-10 py-4 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-navy-light transition-all duration-300 w-full justify-center md:w-auto"
                        >
                            <Send className="w-4 h-4" />
                            Send My Message
                        </button>
                    </form>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
