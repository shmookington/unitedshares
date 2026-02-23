"use client";

import { motion } from "framer-motion";
import { TrendingUp, MapPin, Calendar, Clock, Percent, DollarSign, Building, Users, ArrowUpRight, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

const developments = [
    {
        name: "Palazzo Del Lago",
        subtitle: "A Gem Inspired By The Beauty Of Renaissance Italy",
        image: "/assets/portfolio/palazzo.jpg",
        status: "active",
    },
    {
        name: "BLISS",
        subtitle: "Bliss Residential Development Hutchinson Island, Florida",
        image: "/assets/portfolio/bliss.jpg",
        status: "active",
    },
    {
        name: "Lake Crossing Plaza",
        subtitle: "Lake Crossing Plaza, Kissimmee Florida",
        image: "/assets/portfolio/lake-crossing.jpg",
        status: "active",
    },
    {
        name: "Pointe Grand Apartments",
        subtitle: "Pointe Grand Apartments, Deland FL",
        image: "/assets/portfolio/pointe-grand.jpg",
        status: "sold",
    },
    {
        name: "Landings at Lake Jackson",
        subtitle: "Sebring FL",
        image: "/assets/portfolio/landings.jpg",
        status: "active",
    },
    {
        name: "La Vista Punta Cana",
        subtitle: "Branded Residences by Melia Hotels",
        image: "/assets/portfolio/la-vista.jpg",
        status: "coming-soon",
    },
];

const crowdfundedProjects = [
    { location: "Miami, Florida", investment: "$259,000", date: "May 2013", duration: "49 Days", roi: "12%" },
    { location: "Miami, Florida", investment: "$315,000", date: "November 2013", duration: "71 Days", roi: "14%" },
    { location: "Miami, Florida", investment: "$48,000", date: "July 2013", duration: "22 Days", roi: "11%" },
    { location: "Kissimmee, Florida", investment: "$225,000", date: "December 2013", duration: "65 Days", roi: "10%" },
    { location: "Kissimmee, Florida", investment: "$199,000", date: "February 2014", duration: "81 Days", roi: "9%" },
    { location: "Kissimmee, Florida", investment: "$175,000", date: "March 2014", duration: "69 Days", roi: "12%" },
    { location: "Orlando, Florida", investment: "$160,000", date: "May 2014", duration: "60 Days", roi: "13%" },
    { location: "Kissimmee, Florida", investment: "$87,000", date: "July 2014", duration: "25 Days", roi: "14%" },
    { location: "London", investment: "$235,000", date: "March 2014", duration: "68 Days", roi: "12%" },
    { location: "Manchester", investment: "$165,000", date: "August 2014", duration: "112 Days", roi: "11%" },
    { location: "Manchester", investment: "$49,000", date: "June 2014", duration: "17 Days", roi: "12%" },
    { location: "Istanbul", investment: "$90,000", date: "June 2014", duration: "24 Days", roi: "16.5%" },
    { location: "Istanbul", investment: "$110,000", date: "July 2014", duration: "26 Days", roi: "16.5%" },
    { location: "Bodrum-Yalikavak, Turkey", investment: "$115,000", date: "July 2014", duration: "25 Days", roi: "17%" },
    { location: "Porto New Cairo, Egypt", investment: "$490,000", date: "November 2013", duration: "53 Days", roi: "16%" },
    { location: "Porto New Cairo", investment: "$1,100,000", date: "February 2014", duration: "84 Days", roi: "17%" },
    { location: "La Hacienda Bay, North Coast", investment: "$225,000", date: "May 2014", duration: "23 Days", roi: "15%" },
    { location: "Kamala Beach, Phuket", investment: "$191,000", date: "May 2014", duration: "28 Days", roi: "17%" },
    { location: "Patong Beach, Phuket", investment: "$1,300,000", date: "October 2014", duration: "89 Days", roi: "18%" },
    { location: "Marbella, Spain", investment: "$115,000", date: "April 2014", duration: "37 Days", roi: "13%" },
    { location: "Marbella Golden Mile, Spain", investment: "$160,000", date: "April 2014", duration: "23 Days", roi: "14%" },
];

const partners = [
    "The Ritz-Carlton",
    "Four Seasons Hotels and Resorts",
    "Vistacana",
    "Melia Hotels International",
    "LOFTY",
    "The Manhattan Club",
];

export default function InvestmentsPage() {
    const [formData, setFormData] = useState({
        name: "", phone: "", email: "", subject: "", company: "",
        willingToInvest: "", investmentCountry: "", message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = `mailto:info@unitedshares.com?subject=${encodeURIComponent(formData.subject || "Investment Inquiry")}&body=${encodeURIComponent(
            `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nCompany: ${formData.company}\nWilling to Invest: ${formData.willingToInvest}\nInvestment Country: ${formData.investmentCountry}\n\n${formData.message}`
        )}`;
    };

    return (
        <main className="min-h-screen bg-obsidian text-pearl font-sans selection:bg-gold selection:text-obsidian">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-[#0A0A0A] to-obsidian" />
                <div className="absolute top-0 right-0 w-[60vw] h-[50vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-[0.3em] uppercase text-xs font-medium">Investments</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>

                        <h1 className="font-serif text-5xl md:text-7xl text-pearl leading-[1.1] mb-8">
                            Take Action <span className="text-gold italic">Now</span>
                        </h1>

                        <p className="text-pearl/50 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                            Your future in real estate starts now with United Shares.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-[40vw] h-[30vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-medium">How It Works</span>
                            </div>

                            <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-6">
                                Your Real Estate Investment{" "}
                                <span className="text-gold italic">Dream</span> Starts Here
                            </h2>

                            <p className="text-pearl/50 font-light text-lg leading-relaxed">
                                Welcome to the gateway of your real estate investment dreams – United Shares.
                                We are your trusted partner in navigating the dynamic world of real estate investments.
                                At United Shares, we understand that every property has a story, and we&apos;re here to help
                                you find the one that aligns with your vision and financial goals. Join us on this
                                exciting journey, and let&apos;s build your real estate portfolio together.
                            </p>
                        </motion.div>

                        {/* Video Embed */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="bg-[#0A0A0A] border border-pearl/8 rounded-2xl overflow-hidden aspect-video">
                                <iframe
                                    src="https://player.vimeo.com/video/880224812?h=12345"
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                    title="United Shares Investments Video"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Developments */}
            <section className="py-24 border-t border-pearl/5">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Portfolio</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Our <span className="text-gold italic">Developments</span>
                        </h2>
                        <p className="text-pearl/50 font-light max-w-2xl mx-auto">
                            Discover a curated selection of meticulously planned, high-quality real estate developments
                            that showcase our dedication to innovation and sustainability.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {developments.map((dev, index) => (
                            <motion.div
                                key={dev.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative"
                            >
                                <div className="relative bg-[#0A0A0A] border border-pearl/8 rounded-2xl overflow-hidden hover:border-gold/20 transition-all duration-500">
                                    {/* Status badge */}
                                    {dev.status !== "active" && (
                                        <div className={`absolute top-4 right-4 z-20 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase ${dev.status === "sold"
                                                ? "bg-burgundy/80 text-pearl"
                                                : "bg-gold/80 text-obsidian"
                                            }`}>
                                            {dev.status === "sold" ? "Sold" : "Coming Soon"}
                                        </div>
                                    )}

                                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
                                        <div className="absolute inset-0 bg-obsidian/20 flex items-center justify-center">
                                            <Building className="w-12 h-12 text-pearl/10" />
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="font-serif text-xl text-pearl mb-2 group-hover:text-gold transition-colors duration-300">
                                            {dev.name}
                                        </h3>
                                        <p className="text-pearl/40 text-sm font-light">{dev.subtitle}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Invest With Us - Contact Form */}
            <section className="py-24 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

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
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Get Started</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Invest <span className="text-gold italic">With Us</span>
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
                        className="bg-[#0A0A0A] border border-pearl/8 rounded-2xl p-8 md:p-12 space-y-6"
                    >
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent rounded-t-2xl" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { key: "name", label: "Name", type: "text" },
                                { key: "phone", label: "Phone", type: "tel" },
                                { key: "email", label: "Email", type: "email" },
                                { key: "subject", label: "Subject", type: "text" },
                                { key: "company", label: "Company", type: "text" },
                                { key: "willingToInvest", label: "Willing To Invest", type: "text" },
                            ].map((field) => (
                                <div key={field.key} className="relative">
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

                        <div className="relative">
                            <label className="text-pearl/30 text-xs tracking-widest uppercase block mb-2">Investment Country</label>
                            <input
                                type="text"
                                value={formData.investmentCountry}
                                onChange={(e) => setFormData({ ...formData, investmentCountry: e.target.value })}
                                className="w-full bg-obsidian border border-pearl/10 rounded-xl px-5 py-3.5 text-pearl font-light text-sm placeholder-pearl/20 focus:border-gold/40 focus:outline-none transition-colors duration-300"
                                placeholder="Investment Country"
                            />
                        </div>

                        <div className="relative">
                            <label className="text-pearl/30 text-xs tracking-widest uppercase block mb-2">Message</label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                rows={5}
                                className="w-full bg-obsidian border border-pearl/10 rounded-xl px-5 py-3.5 text-pearl font-light text-sm placeholder-pearl/20 focus:border-gold/40 focus:outline-none transition-colors duration-300 resize-none"
                                placeholder="Tell us about your investment goals..."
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

            {/* Crowdfunded Projects */}
            <section className="py-24 border-t border-pearl/5">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Track Record</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Crowdfunded <span className="text-gold italic">Projects</span>
                        </h2>
                    </motion.div>

                    {/* Table View */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-[#0A0A0A] border border-pearl/8 rounded-2xl overflow-hidden"
                    >
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-pearl/8">
                                        <th className="text-left text-pearl/30 text-xs tracking-widest uppercase font-medium px-6 py-4">
                                            <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Location</div>
                                        </th>
                                        <th className="text-left text-pearl/30 text-xs tracking-widest uppercase font-medium px-6 py-4">
                                            <div className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5" /> Investment</div>
                                        </th>
                                        <th className="text-left text-pearl/30 text-xs tracking-widest uppercase font-medium px-6 py-4 hidden md:table-cell">
                                            <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> Date</div>
                                        </th>
                                        <th className="text-left text-pearl/30 text-xs tracking-widest uppercase font-medium px-6 py-4 hidden lg:table-cell">
                                            <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Duration</div>
                                        </th>
                                        <th className="text-right text-pearl/30 text-xs tracking-widest uppercase font-medium px-6 py-4">
                                            <div className="flex items-center gap-2 justify-end"><Percent className="w-3.5 h-3.5" /> ROI</div>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {crowdfundedProjects.map((project, index) => (
                                        <tr
                                            key={index}
                                            className="border-b border-pearl/5 last:border-none hover:bg-pearl/3 transition-colors duration-200"
                                        >
                                            <td className="px-6 py-4 text-pearl/70 text-sm font-light">{project.location}</td>
                                            <td className="px-6 py-4 text-pearl text-sm font-medium">{project.investment}</td>
                                            <td className="px-6 py-4 text-pearl/40 text-sm font-light hidden md:table-cell">{project.date}</td>
                                            <td className="px-6 py-4 text-pearl/40 text-sm font-light hidden lg:table-cell">{project.duration}</td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="text-emerald-400 text-sm font-medium bg-emerald-400/10 px-3 py-1 rounded-full">
                                                    {project.roi}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Partners & Affiliates */}
            <section className="py-24 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40vw] h-[20vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-5xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Trusted By</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Our Partners & <span className="text-gold italic">Affiliates</span>
                        </h2>
                        <p className="text-pearl/50 font-light max-w-xl mx-auto">
                            We&apos;re very proud to have as our partners and affiliates some of the most established names in the industry.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {partners.map((partner, index) => (
                            <motion.div
                                key={partner}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.08 }}
                                className="bg-[#0A0A0A] border border-pearl/8 rounded-xl p-8 flex items-center justify-center hover:border-gold/20 transition-all duration-500 group"
                            >
                                <span className="text-pearl/40 text-sm tracking-wider font-light text-center group-hover:text-pearl/70 transition-colors duration-300">
                                    {partner}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
