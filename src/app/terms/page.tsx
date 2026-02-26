import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-white text-navy font-sans">
            <Navbar />
            <section className="pt-32 pb-24 bg-off-white">
                <div className="max-w-3xl mx-auto px-6">
                    <h1 className="font-serif text-4xl md:text-5xl text-navy mb-4">Terms of Service</h1>
                    <p className="text-medium-gray text-sm">Last updated: February 2026</p>
                </div>
            </section>
            <section className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">1. Acceptance of Terms</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">By accessing and using the United Shares website, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">2. Investment Disclaimer</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">All investments involve risk. Past performance is not indicative of future results. The information on this website does not constitute an offer to sell or a solicitation of an offer to buy any securities. United Shares does not provide investment advice, and each investor must perform their own due diligence.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">3. Fair Housing</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">United Shares is committed to compliance with the Fair Housing Act and all applicable state and local fair housing laws. We do not discriminate on the basis of race, color, religion, sex, national origin, disability, or familial status.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">4. Intellectual Property</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">All content on this website, including text, images, logos, and design elements, is the property of United Shares and is protected by copyright and trademark laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">5. User Conduct</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">You agree not to use this website for any unlawful purpose, to interfere with the operation of the website, or to attempt to gain unauthorized access to any systems or networks connected to this website.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">6. Limitation of Liability</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">United Shares shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from your use of or inability to use this website or any information provided herein.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">7. Third-Party Links</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">This website may contain links to third-party websites. United Shares is not responsible for the content, privacy policies, or practices of any third-party sites.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">8. Changes to Terms</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to this website.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">9. Governing Law</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">These Terms of Service are governed by the laws of the State of Florida, without regard to its conflict of law provisions.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">10. Contact</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">
                        For questions about these Terms, contact us at:<br />
                        United Shares<br />
                        13780 International Drive S.<br />
                        Orlando, Florida 32821 – USA<br />
                        info@unitedshares.com
                    </p>
                </div>
            </section>
            <FooterSection />
        </main>
    );
}
