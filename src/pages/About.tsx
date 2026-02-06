import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const values = [
  { icon: Target, title: "Results-Driven", desc: "Every engagement is measured by tangible business outcomes — not just technical deliverables." },
  { icon: Eye, title: "Transparency", desc: "Clear communication, honest timelines, and no hidden costs. You always know where your project stands." },
  { icon: Users, title: "Partnership", desc: "We embed within your team, not beside it. Your success is our success." },
  { icon: Award, title: "Excellence", desc: "Our consultants hold an average of 5+ Salesforce certifications each, ensuring best-in-class delivery." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="gradient-hero py-20 md:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-glow text-sm font-semibold mb-4">About Wizdin</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6">
            Building Long-Term Salesforce Success for Enterprises
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            Founded with a mission to bridge the gap between powerful CRM technology and real business outcomes, Wizdin Solutions has spent over a decade helping organizations unlock the full potential of Salesforce.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Story */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <SectionHeading label="Our Story" title="From Expertise to Impact" />
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            Wizdin Solutions was born from a simple observation: many Salesforce implementations fail not because of the technology, but because of poor alignment between the platform and business processes. Our founders — seasoned Salesforce architects and business strategists — set out to change that.
          </p>
          <p>
            Today, we are a team of 50+ certified Salesforce professionals serving clients across financial services, healthcare, retail, manufacturing, and technology sectors. We've delivered over 200 successful projects, earning a 98% client satisfaction rate.
          </p>
          <p>
            Our approach is consultative, not transactional. We invest time understanding your business before writing a single line of code. This ensures every solution we deliver is purpose-built, scalable, and aligned with your long-term strategy.
          </p>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading label="Our Values" title="What Guides Everything We Do" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-card rounded-xl p-6 shadow-enterprise text-center">
              <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mx-auto mb-4">
                <v.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 gradient-hero text-center">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-display font-bold text-3xl text-primary-foreground mb-4">Let's Build Something Great Together</h2>
        <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
          Discover how Wizdin Solutions can align Salesforce with your business vision.
        </p>
        <Link to="/contact">
          <Button size="lg" className="gradient-accent text-accent-foreground font-semibold px-8 shadow-enterprise-lg hover:opacity-90 transition-opacity">
            Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default About;
