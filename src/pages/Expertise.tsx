import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Cloud, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const clouds = [
  { name: "Sales Cloud", desc: "Automate your sales processes, manage pipelines, and close deals faster with Salesforce's flagship CRM solution.", capabilities: ["Lead & opportunity management", "Sales forecasting", "CPQ integration", "Territory management"] },
  { name: "Service Cloud", desc: "Deliver exceptional customer support across every channel with intelligent case management and self-service portals.", capabilities: ["Omnichannel routing", "Knowledge management", "Field service lightning", "Customer self-service portals"] },
  { name: "Marketing Cloud", desc: "Create personalized customer journeys, automate campaigns, and measure marketing ROI across all touchpoints.", capabilities: ["Journey Builder", "Email Studio", "Social Studio", "Audience segmentation"] },
  { name: "Commerce Cloud", desc: "Build seamless B2B and B2C commerce experiences with unified product catalogs, pricing, and order management.", capabilities: ["Storefront development", "Order management", "B2B & B2C commerce", "Payment integration"] },
  { name: "Experience Cloud", desc: "Build branded portals, forums, and communities that connect customers, partners, and employees.", capabilities: ["Customer portals", "Partner communities", "Knowledge bases", "Custom templates & branding"] },
  { name: "Revenue Cloud", desc: "Streamline quote-to-cash processes with CPQ, billing, and subscription management solutions.", capabilities: ["CPQ configuration", "Billing automation", "Subscription management", "Revenue recognition"] },
  { name: "Health Cloud", desc: "Purpose-built for healthcare organizations to manage patient relationships, care plans, and health data compliance.", capabilities: ["Patient management", "Care plan coordination", "HIPAA compliance", "EHR integration"] },
  { name: "Financial Services Cloud", desc: "Tailored CRM for banks, insurance, and wealth management firms with industry-specific data models.", capabilities: ["Client financial profiles", "Compliance tracking", "Wealth management tools", "Insurance policy management"] },
];

const Expertise = () => (
  <Layout>
    <section className="gradient-hero py-20 md:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-glow text-sm font-semibold mb-4">Salesforce Expertise</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6">
            Certified Expertise Across Every Salesforce Cloud
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            Our team holds 200+ Salesforce certifications spanning every major cloud platform, ensuring we bring best-in-class knowledge to every engagement.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading label="Salesforce Clouds" title="Our Platform Expertise" description="Deep, hands-on experience across the entire Salesforce ecosystem." />
        <div className="grid md:grid-cols-2 gap-6">
          {clouds.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.5 }}
              className="bg-card rounded-xl p-6 shadow-enterprise border border-border hover:border-accent/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                  <Cloud className="h-5 w-5 text-accent-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg">{c.name}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{c.desc}</p>
              <ul className="space-y-2">
                {c.capabilities.map((cap, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 gradient-hero text-center">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-display font-bold text-3xl text-primary-foreground mb-4">Not Sure Which Cloud Is Right for You?</h2>
        <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
          Our experts will assess your requirements and recommend the optimal Salesforce cloud combination for your business.
        </p>
        <Link to="/contact">
          <Button size="lg" className="gradient-accent text-accent-foreground font-semibold px-8 shadow-enterprise-lg hover:opacity-90 transition-opacity">
            Talk to an Expert <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Expertise;
