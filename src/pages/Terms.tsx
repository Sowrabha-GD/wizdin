import Layout from "@/components/Layout";

const Terms = () => (
  <Layout>
    <section className="gradient-hero py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="font-display font-extrabold text-4xl text-primary-foreground">Terms & Conditions</h1>
        <p className="text-primary-foreground/70 mt-2">Last updated: February 2026</p>
      </div>
    </section>
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <h2 className="font-display font-bold text-2xl mb-4">1. Services</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">Wizdin Solutions provides Salesforce consulting, implementation, customization, and support services as described on this website. The specific scope, deliverables, and terms for each engagement will be outlined in a separate Statement of Work (SOW) or service agreement.</p>

        <h2 className="font-display font-bold text-2xl mb-4">2. Intellectual Property</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">All content on this website, including text, graphics, logos, and design, is the property of Wizdin Solutions and is protected by intellectual property laws. Custom work developed for clients becomes their property upon full payment as specified in the engagement agreement.</p>

        <h2 className="font-display font-bold text-2xl mb-4">3. Confidentiality</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">Both parties agree to maintain the confidentiality of proprietary information shared during the course of any consulting engagement. This obligation survives the termination of any service agreement.</p>

        <h2 className="font-display font-bold text-2xl mb-4">4. Limitation of Liability</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">Wizdin Solutions' liability for any claim arising from our services is limited to the fees paid for the specific engagement giving rise to the claim. We are not liable for indirect, incidental, or consequential damages.</p>

        <h2 className="font-display font-bold text-2xl mb-4">5. Website Use</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">This website is provided for informational purposes. While we strive to keep content accurate and up-to-date, we make no warranties about the completeness or accuracy of information presented. Use of this website does not create a client-consultant relationship.</p>

        <h2 className="font-display font-bold text-2xl mb-4">6. Governing Law</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">These terms are governed by the laws of the State of California. Any disputes arising from the use of this website or our services will be resolved in the courts of San Francisco County, California.</p>

        <h2 className="font-display font-bold text-2xl mb-4">7. Changes</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to this website. Continued use constitutes acceptance of the modified terms.</p>

        <h2 className="font-display font-bold text-2xl mb-4">8. Contact</h2>
        <p className="text-muted-foreground leading-relaxed">For questions about these Terms & Conditions, please contact us at info@wizdinsolutions.com.</p>
      </div>
    </section>
  </Layout>
);

export default Terms;
