import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-white text-navy font-sans">
            <Navbar />
            <section className="pt-32 pb-24 bg-off-white">
                <div className="max-w-3xl mx-auto px-6">
                    <h1 className="font-serif text-4xl md:text-5xl text-navy mb-4">Privacy Policy</h1>
                    <p className="text-medium-gray text-sm">Last updated: February 2026</p>
                </div>
            </section>
            <section className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-6 prose prose-sm prose-navy">
                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">1. Information We Collect</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">We collect information you provide directly, including your name, email address, phone number, company name, and investment preferences when you fill out forms on our website.</p>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">We also automatically collect certain information when you visit our site, including your IP address, browser type, operating system, referring URLs, and pages visited.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">2. How We Use Your Information</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">We use the information we collect to:</p>
                    <ul className="list-disc pl-6 text-medium-gray font-light leading-relaxed mb-4 space-y-2">
                        <li>Respond to your inquiries and provide customer service</li>
                        <li>Send you information about investment opportunities</li>
                        <li>Improve our website and services</li>
                        <li>Comply with legal obligations</li>
                        <li>Protect against fraudulent or illegal activity</li>
                    </ul>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">3. Information Sharing</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">4. Cookies</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">Our website uses cookies to enhance your experience. You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can modify your browser settings to decline cookies if you prefer.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">5. Data Security</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">6. Your Rights</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">You have the right to access, correct, or delete your personal information. You may also opt out of receiving marketing communications at any time by contacting us at info@unitedshares.com.</p>

                    <h2 className="font-serif text-2xl text-navy mt-8 mb-4">7. Contact Us</h2>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">If you have any questions about this Privacy Policy, please contact us at:</p>
                    <p className="text-medium-gray font-light leading-relaxed mb-4">
                        United Shares<br />
                        13780 International Drive S.<br />
                        Orlando, Florida 32821 – USA<br />
                        info@unitedshares.com<br />
                        +1 407 996 1290
                    </p>
                </div>
            </section>
            <FooterSection />
        </main>
    );
}
