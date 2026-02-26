"use client";

import { MapPin, Mail, Phone, Send, Calendar, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";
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

            {/* Hero — beach villa bg */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-beach-villa.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-navy/80" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold">Get In Touch</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="Contact Us" className="font-serif text-4xl md:text-6xl text-white leading-[1.1] mb-6 justify-center" tag="h1" />
                    <FadeIn delay={0.3}>
                        <p className="text-white/70 text-lg font-light max-w-xl mx-auto">
                            Our team of experienced professionals is ready to provide you with the guidance and support you need.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Contact Info + Map — palms bg */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-palms.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/90" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <SlideIn direction="left">
                            <div>
                                <TextReveal text="United Shares Contact Details" className="font-serif text-3xl text-navy mb-2" tag="h2" />
                                <FadeIn delay={0.2}>
                                    <p className="text-medium-gray font-light mb-10">Our team is ready to help!</p>
                                </FadeIn>
                                <StaggerContainer staggerDelay={0.1} className="space-y-8">
                                    {contactInfo.map((info) => (
                                        <StaggerItem key={info.label}>
                                            <div className="flex gap-5">
                                                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                                                    <info.icon className="w-5 h-5 text-gold" />
                                                </div>
                                                <div>
                                                    <h3 className="text-medium-gray text-xs tracking-widest uppercase font-medium mb-2">{info.label}</h3>
                                                    {info.items.map((item, idx) => (
                                                        info.links ? (
                                                            <a key={idx} href={info.links[idx]} target={info.label === "WhatsApp" ? "_blank" : undefined} rel={info.label === "WhatsApp" ? "noopener noreferrer" : undefined} className="block text-navy/70 font-light hover:text-gold transition-colors duration-300">{item}</a>
                                                        ) : (
                                                            <p key={idx} className="text-navy/70 font-light">{item}</p>
                                                        )
                                                    ))}
                                                </div>
                                            </div>
                                        </StaggerItem>
                                    ))}
                                </StaggerContainer>

                                <FadeIn delay={0.5}>
                                    <div className="mt-10 pt-8 border-t border-border">
                                        <h3 className="text-medium-gray text-xs tracking-widest uppercase font-medium mb-4">Follow Us</h3>
                                        <div className="flex gap-3 flex-wrap">
                                            {[
                                                { name: "Instagram", url: "https://www.instagram.com/unitedshares_official/" },
                                                { name: "Facebook", url: "https://www.facebook.com/unitedsharesofficial" },
                                                { name: "LinkedIn", url: "https://www.linkedin.com/company/united-shares/" },
                                                { name: "YouTube", url: "https://www.youtube.com/@unitedshares4469" },
                                                { name: "TikTok", url: "https://www.tiktok.com/@unitedshares" },
                                            ].map((social) => (
                                                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="bg-white/80 backdrop-blur-sm border border-border rounded-lg px-4 py-2 text-navy/50 text-xs tracking-wider font-medium hover:border-gold/30 hover:text-gold hover:scale-105 transition-all duration-300">{social.name}</a>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            </div>
                        </SlideIn>

                        <SlideIn direction="right">
                            <div className="bg-white/90 backdrop-blur-sm border border-border rounded-2xl overflow-hidden h-full min-h-[400px] shadow-lg">
                                <iframe src="https://maps.google.com/maps?q=13780+International+Drive+S,+Orlando,+FL+32821&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{ border: 0, minHeight: "400px" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="United Shares Office Location" />
                            </div>
                        </SlideIn>
                    </div>
                </div>
            </section>

            {/* Schedule — ocean bg */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-navy/85" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Schedule a Meeting</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="Book a Consultation" className="font-serif text-3xl md:text-5xl text-white mb-4 justify-center" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-white/60 font-light mb-8 max-w-xl mx-auto">
                            Prefer to talk face-to-face? Schedule a meeting with one of our investment consultants.
                        </p>
                    </FadeIn>

                    <ScaleIn>
                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8 shadow-2xl">
                            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                {[
                                    { icon: Calendar, title: "Virtual Meeting", desc: "30-min video consultation via Zoom or Google Meet" },
                                    { icon: Phone, title: "Phone Call", desc: "Quick 15-min call to discuss your investment goals" },
                                    { icon: MapPin, title: "Office Visit", desc: "Visit our Orlando headquarters on International Drive" },
                                ].map((opt) => (
                                    <StaggerItem key={opt.title}>
                                        <div className="bg-white/10 border border-white/10 rounded-xl p-6 text-center hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">
                                            <opt.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                                            <h3 className="font-serif text-lg text-white mb-1">{opt.title}</h3>
                                            <p className="text-white/50 text-xs font-light">{opt.desc}</p>
                                        </div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                            <FadeIn delay={0.5}>
                                <a href="mailto:info@unitedshares.com?subject=Meeting%20Request" className="inline-flex items-center gap-3 bg-gold text-white px-10 py-4 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-gold-light hover:scale-105 transition-all duration-300">
                                    <Calendar className="w-4 h-4" /> Request a Meeting
                                </a>
                            </FadeIn>
                        </div>
                    </ScaleIn>
                </div>
            </section>

            {/* Contact Form — lobby bg */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-lobby.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/92" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <FadeIn>
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Send a Message</span>
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            </div>
                        </FadeIn>
                        <TextReveal text="Don't hesitate to contact us" className="font-serif text-3xl md:text-5xl text-navy mb-4 justify-center" tag="h2" />
                    </div>

                    <ScaleIn>
                        <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 space-y-6 shadow-lg">
                            <div className="h-1 bg-gold rounded-t-2xl -mt-8 md:-mt-12 -mx-8 md:-mx-12 mb-8 rounded-b-none" />
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[{ key: "name", label: "Name", type: "text" }, { key: "phone", label: "Phone", type: "tel" }, { key: "email", label: "Email", type: "email" }].map((field) => (
                                    <div key={field.key}>
                                        <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">{field.label}</label>
                                        <input type={field.type} value={formData[field.key as keyof typeof formData]} onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })} className="w-full bg-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-navy/40 focus:outline-none focus:ring-2 focus:ring-navy/10 transition-all duration-300" placeholder={field.label} />
                                    </div>
                                ))}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[{ key: "subject", label: "Subject", type: "text" }, { key: "company", label: "Company", type: "text" }].map((field) => (
                                    <div key={field.key}>
                                        <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">{field.label}</label>
                                        <input type={field.type} value={formData[field.key as keyof typeof formData]} onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })} className="w-full bg-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-navy/40 focus:outline-none focus:ring-2 focus:ring-navy/10 transition-all duration-300" placeholder={field.label} />
                                    </div>
                                ))}
                            </div>
                            <div>
                                <label className="text-medium-gray text-xs tracking-widest uppercase block mb-2 font-medium">Message</label>
                                <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={5} className="w-full bg-white border border-border rounded-xl px-5 py-3.5 text-navy font-light text-sm placeholder-medium-gray/40 focus:border-navy/40 focus:outline-none focus:ring-2 focus:ring-navy/10 transition-all duration-300 resize-none" placeholder="How can we help you?" />
                            </div>
                            <button type="submit" className="inline-flex items-center gap-3 bg-navy text-white px-10 py-4 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-navy-light hover:scale-105 transition-all duration-300 w-full justify-center md:w-auto">
                                <Send className="w-4 h-4" /> Send My Message
                            </button>
                        </form>
                    </ScaleIn>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
