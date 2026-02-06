import Layout from "@/components/Layout";

const Privacy = () => (
  <Layout>
    <section className="gradient-hero py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="font-display font-extrabold text-4xl text-primary-foreground">Privacy Policy</h1>
        <p className="text-primary-foreground/70 mt-2">Last updated: February 2026</p>
      </div>
    </section>
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl prose prose-slate">
        <h2 className="font-display font-bold text-2xl mb-4">1. Information We Collect</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">We collect information you provide directly when you fill out our contact forms, request a consultation, or communicate with us via email. This may include your name, email address, company name, phone number, and any details about your project requirements.</p>

        <h2 className="font-display font-bold text-2xl mb-4">2. How We Use Your Information</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">We use the information we collect to respond to your inquiries, provide consulting services, send relevant communications about our services, and improve our website experience. We do not sell, rent, or trade your personal information to third parties.</p>

        <h2 className="font-display font-bold text-2xl mb-4">3. Data Security</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and access controls.</p>

        <h2 className="font-display font-bold text-2xl mb-4">4. Cookies & Analytics</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">Our website may use cookies and analytics tools to understand how visitors interact with our site. This data helps us improve our content and user experience. You can disable cookies through your browser settings.</p>

        <h2 className="font-display font-bold text-2xl mb-4">5. Third-Party Services</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">We may use third-party services such as analytics providers and hosting services. These services have their own privacy policies, and we encourage you to review them.</p>

        <h2 className="font-display font-bold text-2xl mb-4">6. Your Rights</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at info@wizdinsolutions.com.</p>

        <h2 className="font-display font-bold text-2xl mb-4">7. Contact</h2>
        <p className="text-muted-foreground leading-relaxed">If you have any questions about this Privacy Policy, please contact us at info@wizdinsolutions.com.</p>
      </div>
    </section>
  </Layout>
);

export default Privacy;
