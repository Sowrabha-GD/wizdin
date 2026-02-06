import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Heart, ShoppingCart, Factory, Cpu, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const industries = [
  { icon: Building2, title: "Financial Services", desc: "Banks, insurance companies, and wealth management firms trust us to implement compliant, client-centric Salesforce solutions that streamline operations and enhance customer relationships.", useCases: ["Client onboarding automation", "Regulatory compliance tracking", "Wealth management dashboards", "Cross-sell & up-sell optimization"] },
  { icon: Heart, title: "Healthcare & Life Sciences", desc: "We help healthcare providers and life sciences organizations manage patient relationships, coordinate care, and maintain HIPAA compliance within Salesforce.", useCases: ["Patient relationship management", "Care plan coordination", "Clinical trial management", "HIPAA-compliant data handling"] },
  { icon: ShoppingCart, title: "Retail & E-Commerce", desc: "From unified customer profiles to personalized marketing journeys, we help retailers deliver seamless omnichannel experiences.", useCases: ["Unified customer views", "Loyalty program management", "Omnichannel commerce", "Inventory & order integration"] },
  { icon: Factory, title: "Manufacturing", desc: "We connect sales, service, and supply chain operations on Salesforce to improve visibility, reduce cycle times, and boost dealer relationships.", useCases: ["Dealer & distributor portals", "Quote-to-cash automation", "Supply chain visibility", "Field service optimization"] },
  { icon: Cpu, title: "Technology", desc: "Technology companies leverage our expertise to scale their Salesforce instances alongside rapid growth, manage complex subscription models, and accelerate sales cycles.", useCases: ["Subscription & renewal management", "Partner ecosystem management", "Product catalog integration", "Usage-based billing"] },
  { icon: Briefcase, title: "Professional Services", desc: "Consulting firms, agencies, and professional services organizations use our solutions to manage client relationships, track project pipelines, and improve resource utilization.", useCases: ["Project pipeline management", "Resource planning", "Client engagement tracking", "Time & billing integration"] },
];

const Industries = () => (
  <Layout>
    <section className="gradient-hero py-20 md:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-glow text-sm font-semibold mb-4">Industries</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6">
            Industry-Specific Salesforce Solutions
          </h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            We bring deep domain expertise to every engagement, ensuring your Salesforce solution addresses the specific challenges and regulations of your industry.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="space-y-8">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-xl p-8 shadow-enterprise border border-border"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center shrink-0">
                  <ind.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-xl mb-2">{ind.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{ind.desc}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {ind.useCases.map((u, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{u}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 gradient-hero text-center">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-display font-bold text-3xl text-primary-foreground mb-4">Don't See Your Industry?</h2>
        <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
          Our consulting methodology adapts to any sector. Let's discuss your unique requirements.
        </p>
        <Link to="/contact">
          <Button size="lg" className="gradient-accent text-accent-foreground font-semibold px-8 shadow-enterprise-lg hover:opacity-90 transition-opacity">
            Contact Us <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Industries;
