"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

const faqs = [
    {
        q: "How does the investment process with United Shares work?",
        a: "United Shares is an investment platform that allows accredited investors to invest in pre-identified private real estate investments. Investors can invest as little as $10,000 into each opportunity via a United Shares Fund. The money is held in an escrow account and once the investment target is met, it is transferred for the purpose of investing in a specific property.",
    },
    {
        q: "When I invest on United Shares, what do I own?",
        a: "When you invest through United Shares, you own shares in a separate Limited Liability Company (LLC) that is set up for each investment opportunity. The LLC will either purchase or hold equity in the real estate property. This structure allows for limited financial exposure and avoids taxes at the entity level.",
    },
    {
        q: "How do investors benefit?",
        a: "Investors benefit from potential strong returns and cash flow, access to pre-vetted real estate investments, lower investment minimums, and the opportunity for diversification.",
    },
    {
        q: "Can I invest in foreign investments?",
        a: "Yes, United Shares allows investors to invest in foreign investments. The platform is registered in all locations where investment opportunities are allocated to facilitate necessary transactions.",
    },
    {
        q: "How is United Shares different than a Real Estate Investment Trust (REIT)?",
        a: "United Shares allows investors to choose and invest in specific properties or pre-selected properties, whereas REITs typically only allow investments into pools of capital limited by asset class or geography. REITs also often charge higher fees, and their public trading can make them more volatile.",
    },
    {
        q: "Are the investments risky?",
        a: "Yes, these investments are not guaranteed and carry risk. Investors should be prepared to bear the loss of their entire investment.",
    },
    {
        q: "How are investments selected before coming onto United Shares?",
        a: "Investments on United Shares are pre-vetted by the platform before they are made available to investors. The platform employs a thorough selection process to ensure the quality and viability of each investment opportunity.",
    },
    {
        q: "Where do you get your investment inventory?",
        a: "United Shares has a secret recipe that we can not share it out, however, rest assure that with a strong team of global analysts, under-writers, originators, and official entities, we guarantee that you will have the Highest Return on Investment.",
    },
    {
        q: "Does United Shares recommend investments?",
        a: "While United Shares provides investors with significant information including market data, property information and third party information United Shares makes no recommendations about any particular investment and each investor must do their own due diligence before making a decision to invest.",
    },
    {
        q: "How can you track your investment performance?",
        a: "All investors have access to a United Shares investor dashboard. Through the dashboard, investors can track how much has been invested, which transactions are active, and how much investors have earned on the investment to date. In addition, United Shares provides quarterly updates via both the investor dashboard and email.",
    },
    {
        q: "How long is the investment period?",
        a: "The investment period varies generally depending on the type of investment. Investing in Residential Properties could be 6-12 months while Commercial investments could range from 1-5 years. Please review the expected hold period for each investment before making an investment.",
    },
    {
        q: "What happens if the target-funding amount is not met?",
        a: "If the target-funding amount is not met, 100% of funds transferred by you to us will be returned to you. Please note that in certain cases, the target-funding amount may be increased in order to meet investor demand for a specific investment opportunity.",
    },
    {
        q: "When can I start investing with United Shares?",
        a: "As soon as you sign up with United Shares, your investment consultant will guide you on how to get started. Most of our new investors start within their first week.",
    },
    {
        q: "What types of properties can investors invest in?",
        a: "United Shares offers access to a mixture of property types, including but not limited, to multi-family, retail, office, industrial, self-storage, medical office, and hospitality.",
    },
    {
        q: "How do investors earn returns?",
        a: "The fund you invest in will be secured by a residential or commercial property and will receive bi-yearly interest payments. A share of those payments will be deposited directly into a bank account of your choice in accordance with the terms of the operating agreement for the fund. The fund you invest in will receive periodic payments of cash flow from rents and/or a share of the proceeds when the property is eventually sold.",
    },
    {
        q: "When can I expect a return on my investment and how will it be distributed?",
        a: "Projected returns and distributions, as well as a timetable for milestones and a distribution schedule, would be specific to each listing and, when available, would be noted in the offering documents for that investment.",
    },
    {
        q: "When can distributions be expected?",
        a: "Distributions depend on the specific investment, but are typically provided to debt investors twice a year unless requested otherwise. Please review the expected distribution schedule for each investment before making an investment. No distributions are guaranteed.",
    },
    {
        q: "How long does it take to secure a transaction?",
        a: "Most transactions are funded and secured within 30-60 days of going live on the United Shares platform. Due diligence and sponsor on-boarding typically takes 2 weeks, but can be shortened if all materials are received quickly.",
    },
    {
        q: "What reporting is required?",
        a: "United Shares requires quarterly qualitative and quantitative reporting and monthly updates.",
    },
    {
        q: "Are these investments liquid? When will I get my investment back?",
        a: "Private real estate investments of the type you find on United Shares are not traded on a public market and as a result, your shares in these investments cannot be easily traded or sold. Each investment has a unique projected \"hold period\". The hold period is the expected time investors will be involved with the investment until it is re-sold. This expected hold period will be made available to investors through the Investment Overview Page and currently ranges from less than 6 months to greater than 5 years.",
    },
];

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.03 }}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left group"
            >
                <div className={`flex items-center justify-between gap-6 px-6 py-5 rounded-xl border transition-all duration-300 ${isOpen
                    ? "bg-[#0A0A0A] border-gold/20"
                    : "bg-transparent border-pearl/8 hover:border-pearl/15 hover:bg-pearl/3"
                    }`}>
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                        <span className="text-gold/40 text-xs font-mono flex-shrink-0">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className={`font-sans text-sm md:text-base font-light transition-colors duration-300 ${isOpen ? "text-gold" : "text-pearl/80 group-hover:text-pearl"
                            }`}>
                            {faq.q}
                        </h3>
                    </div>
                    <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${isOpen ? "text-gold rotate-180" : "text-pearl/30"
                        }`} />
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 py-5 ml-10 border-l border-gold/20">
                            <p className="text-pearl/50 font-light text-sm leading-relaxed">
                                {faq.a}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function FAQPage() {
    return (
        <main className="min-h-screen bg-obsidian text-pearl font-sans selection:bg-gold selection:text-obsidian">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-[#0A0A0A] to-obsidian" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50vw] h-[40vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-[0.3em] uppercase text-xs font-medium">FAQ</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>

                        <h1 className="font-serif text-5xl md:text-7xl text-pearl leading-[1.1] mb-6">
                            Most Popular <span className="text-gold italic">Questions</span>
                        </h1>

                        <p className="text-pearl/50 text-lg font-light max-w-xl mx-auto">
                            Learn everything there is to know about United Shares and our investment opportunities.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* FAQ List */}
            <section className="py-20 border-t border-pearl/5">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <FAQItem key={index} faq={faq} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-[#080808] to-obsidian" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vh] bg-gold/3 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-serif text-3xl md:text-4xl text-pearl mb-4">
                            Have any <span className="text-gold italic">inquiry?</span>
                        </h2>
                        <p className="text-pearl/50 font-light mb-8">
                            Can&apos;t find the answer you&apos;re looking for? Reach out to our team.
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

            <FooterSection />
        </main>
    );
}
