"use client";

import { motion } from "framer-motion";
import { Users, Sparkles, GraduationCap, ArrowUpRight, Mail, Star } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

const values = [
    {
        icon: Sparkles,
        title: "Be yourself",
        desc: "Embrace the opportunity to become our agent at United Shares. We encourage you to be yourself as you step into the world of real estate and investments. Join our team, where your unique qualities and talents are valued, and together, we'll shape the future of the industry.",
    },
    {
        icon: Star,
        title: "Make a difference",
        desc: "By becoming an agent with United Shares, you have the power to make a difference. We believe that every individual can contribute to the success of our team, and we encourage you to bring your unique abilities to the forefront. With us, it's not just about real estate; it's about making a difference in the industry. Join our mission, and let's create lasting change together.",
    },
    {
        icon: GraduationCap,
        title: "Learn from the best",
        desc: "Learn from the best at United Shares. Our team is comprised of industry leaders with over 21 years of combined experience in real estate, investing, development, investment banking, consulting, and advisory. Our key players have been recognized as the best in the industry, winning numerous awards.",
    },
];

export default function BecomeAgentPage() {
    return (
        <main className="min-h-screen bg-obsidian text-pearl font-sans selection:bg-gold selection:text-obsidian">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-[#0A0A0A] to-obsidian" />
                <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-[0.3em] uppercase text-xs font-medium">Careers</span>
                            </div>

                            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-pearl leading-[1.1] mb-8">
                                Unlock Your{" "}
                                <span className="text-gold italic">Potential</span>
                            </h1>

                            <p className="text-pearl/50 text-lg font-light leading-relaxed mb-10 max-w-lg">
                                Step into the world of real estate and investments by joining United Shares as an agent.
                                Our experienced team and extensive network offer you the opportunity to thrive and succeed.
                                With a diverse range of investment options, you can build your path to success in the
                                dynamic real estate landscape.
                            </p>

                            <a
                                href="mailto:info@unitedshares.com"
                                className="inline-flex items-center gap-3 bg-gold text-obsidian px-10 py-4 rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold/90 transition-all duration-300"
                            >
                                <Mail className="w-4 h-4" />
                                Contact Us
                            </a>
                        </motion.div>

                        {/* Stats / Highlights Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="bg-[#0A0A0A] border border-pearl/8 rounded-3xl p-10 relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold/5 blur-[80px] rounded-full" />

                                <Users className="w-10 h-10 text-gold/60 mb-6" />

                                <h3 className="font-serif text-2xl text-pearl mb-2">Join us on our mission</h3>
                                <h3 className="font-serif text-3xl text-gold italic mb-6">to enhance global real estate</h3>

                                <p className="text-pearl/50 font-light leading-relaxed mb-8">
                                    investments and shape the future of the industry. Our team of seasoned professionals
                                    will guide you every step of the way as you build your career with United Shares.
                                </p>

                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { value: "21+", label: "Years Experience" },
                                        { value: "30+", label: "Team Members" },
                                        { value: "6+", label: "Countries" },
                                    ].map((stat) => (
                                        <div key={stat.label} className="text-center">
                                            <div className="text-gold font-serif text-2xl mb-1">{stat.value}</div>
                                            <div className="text-pearl/30 text-xs tracking-wider uppercase">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Value Props */}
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
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Why Join Us</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl">
                            What Makes Us <span className="text-gold italic">Different</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className="group"
                            >
                                <div className="relative bg-[#0A0A0A] border border-pearl/8 rounded-2xl p-8 h-full hover:border-gold/20 transition-all duration-500 overflow-hidden">
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                                        <value.icon className="w-6 h-6 text-gold" />
                                    </div>

                                    <h3 className="font-serif text-xl text-pearl mb-4">{value.title}</h3>
                                    <p className="text-pearl/40 font-light text-sm leading-relaxed">{value.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Be a Part of Something Better */}
            <section className="py-24 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-[#080808] to-obsidian" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-6">
                            Be a part of something{" "}
                            <span className="text-gold italic">better</span>
                        </h2>
                        <p className="text-pearl/50 font-light text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                            Step into the world of real estate and investments by joining United Shares as an agent.
                            Our experienced team and extensive network offer you the opportunity to thrive and succeed.
                            With a diverse range of investment options, you can build your path to success in the
                            dynamic real estate landscape. Join us on our mission to enhance global real estate
                            investments and shape the future of the industry.
                        </p>
                        <a
                            href="mailto:info@unitedshares.com"
                            className="inline-flex items-center gap-3 bg-gold text-obsidian px-10 py-4 rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold/90 transition-all duration-300"
                        >
                            <Mail className="w-4 h-4" />
                            Contact Us
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Don't Miss the Chance */}
            <section className="py-24 border-t border-pearl/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-medium">Your Next Step</span>
                            </div>
                            <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-6">
                                Don&apos;t Miss the{" "}
                                <span className="text-gold italic">Chance</span>
                            </h2>
                            <p className="text-pearl/50 font-light text-lg leading-relaxed">
                                When you join us, you&apos;re not just becoming an agent; you&apos;re entering a learning
                                environment where the best in the business guide you to success. Take the next step
                                in your real estate career and learn from the best with United Shares.
                            </p>
                        </motion.div>

                        {/* Spanish Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="bg-[#0A0A0A] border border-pearl/8 rounded-2xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

                                <h3 className="font-serif text-2xl text-gold italic mb-4">Únete a United Shares</h3>
                                <p className="text-pearl/50 font-light text-sm leading-relaxed mb-6">
                                    Adéntrate en el mundo de bienes raíces e inversiones uniéndote a United Shares
                                    como agente. Nuestro experimentado equipo y amplia red te ofrecen la oportunidad
                                    de prosperar y tener éxito. Con una variedad de opciones de inversión, puedes
                                    construir tu camino hacia el éxito en el dinámico panorama de bienes raíces.
                                    Únete a nuestra misión de mejorar las inversiones globales en bienes raíces y
                                    dar forma al futuro de la industria.
                                </p>
                                <a
                                    href="mailto:info@unitedshares.com"
                                    className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase hover:text-gold/80 transition-colors duration-300"
                                >
                                    Contáctenos <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
