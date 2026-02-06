import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Settings, Code, Plug, BarChart3, Shield, Headphones, Rocket, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Settings, title: "Salesforce Implementation", desc: "Full lifecycle implementation from requirements gathering and solution design to configuration, data migration, testing, and go-live. We ensure your Salesforce instance is set up for long-term success.", features: ["Requirements & gap analysis", "Solution architecture", "Data migration & testing", "User training & change management"] },
  { icon: Code, title: "Custom Development", desc: "When out-of-the-box Salesforce doesn't meet your needs, our developers build custom solutions using Apex, Lightning Web Components, and Visualforce.", features: ["Custom Apex triggers & classes", "Lightning Web Components", "Visualforce pages", "AppExchange app development"] },
  { icon: Plug, title: "Integration Services", desc: "Connect Salesforce with your ERP, marketing automation, finance systems, and more. We build reliable, scalable integrations using MuleSoft, APIs, and middleware.", features: ["REST & SOAP API integrations", "MuleSoft implementations", "Third-party connectors", "Real-time data synchronization"] },
  { icon: BarChart3, title: "Data & Analytics", desc: "Transform your Salesforce data into actionable insights with custom reports, dashboards, and Einstein Analytics implementations.", features: ["Custom reports & dashboards", "Einstein Analytics setup", "Data quality management", "Predictive analytics"] },
  { icon: Shield, title: "Security & Compliance", desc: "Protect your Salesforce environment with robust security configurations, access controls, and compliance frameworks tailored to your industry.", features: ["Security health checks", "Role & permission setup", "Field-level encryption", "Compliance auditing"] },
  { icon: Headphones, title: "Managed Support", desc: "Ongoing Salesforce administration, optimization, and user support so your team can focus on what they do best.", features: ["24/7 support options", "Performance optimization", "Regular health checks", "User training programs"] },
  { icon: Rocket, title: "Salesforce Advisory", desc: "Strategic CRM consulting to help you define your Salesforce roadmap, evaluate cloud options, and plan for scalable growth.", features: ["CRM strategy development", "Cloud evaluation", "Roadmap planning", "ROI analysis"] },
  { icon: RefreshCw, title: "Migration & Upgrades", desc: "Migrate from legacy CRMs or upgrade your existing Salesforce instance to the latest features with zero disruption.", features: ["Legacy CRM migration", "Classic to Lightning migration", "Release management", "Regression testing"] },
];

const Services = () => (
  <Layout>
    <section className="gradient-hero py-20 md:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-glow text-sm font-semibold mb-4">Our Services</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6">
            End-to-End Salesforce Consulting Services
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            From strategy and implementation to ongoing support, we provide the full spectrum of Salesforce services your business needs to succeed.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="space-y-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-xl p-8 shadow-enterprise hover:shadow-enterprise-lg transition-shadow border border-border"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center shrink-0">
                  <s.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-xl mb-2">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {s.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 gradient-hero text-center">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-display font-bold text-3xl text-primary-foreground mb-4">Need a Custom Solution?</h2>
        <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
          Every business is unique. Let's discuss your specific Salesforce challenges and design a solution that fits.
        </p>
        <Link to="/contact">
          <Button size="lg" className="gradient-accent text-accent-foreground font-semibold px-8 shadow-enterprise-lg hover:opacity-90 transition-opacity">
            Book a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Services;
