import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Cloud, Settings, Users, Shield, BarChart3, Headphones, CheckCircle2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/hero-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const services = [
  { icon: Settings, title: "Salesforce Implementation", desc: "End-to-end deployment tailored to your business processes, from discovery to go-live." },
  { icon: Cloud, title: "Custom Development", desc: "Apex, Lightning Web Components, and Visualforce solutions for complex requirements." },
  { icon: Users, title: "Integration Services", desc: "Seamless connections between Salesforce and your existing enterprise systems." },
  { icon: BarChart3, title: "Data & Analytics", desc: "Reports, dashboards, and Einstein Analytics for data-driven decision-making." },
  { icon: Shield, title: "Security & Compliance", desc: "Robust governance frameworks to protect your Salesforce environment." },
  { icon: Headphones, title: "Managed Support", desc: "Ongoing administration, optimization, and user training for sustained ROI." },
];

const clouds = [
  "Sales Cloud", "Service Cloud", "Marketing Cloud", "Commerce Cloud",
  "Experience Cloud", "Revenue Cloud", "Health Cloud", "Financial Services Cloud",
];

const industries = [
  "Financial Services", "Healthcare & Life Sciences", "Retail & E-Commerce",
  "Manufacturing", "Technology", "Professional Services",
];

const metrics = [
  { value: "200+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Certified Consultants" },
  { value: "12+", label: "Years of Experience" },
];

const testimonials = [
  {
    quote: "Wizdin Solutions transformed our sales operations. Their deep Salesforce expertise and commitment to understanding our business made all the difference.",
    author: "Sarah Chen",
    role: "VP of Sales, TechScale Inc.",
  },
  {
    quote: "The team delivered a complex multi-cloud implementation on time and within budget. Their professionalism and technical depth are unmatched.",
    author: "Michael Torres",
    role: "CTO, GlobalFinance Group",
  },
  {
    quote: "We've seen a 40% increase in lead conversion since partnering with Wizdin. They didn't just implement — they truly optimized our CRM strategy.",
    author: "Priya Sharma",
    role: "Head of Marketing, MedVantage",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/60" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8 py-24 md:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-glow text-sm font-semibold mb-6">
              Salesforce Consulting Partner
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-[1.1] mb-6">
              Unlock the Full Power of Salesforce for Your Business
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-8 max-w-2xl">
              Wizdin Solutions delivers expert Salesforce implementation, customization, and support — helping enterprises streamline operations, accelerate growth, and maximize CRM ROI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="gradient-accent text-accent-foreground font-semibold px-8 text-base shadow-enterprise-lg hover:opacity-90 transition-opacity">
                  Book a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 text-base">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <SectionHeading label="About Us" title="Your Trusted Salesforce Partner" centered={false} />
              <p className="text-muted-foreground leading-relaxed mb-4">
                With over a decade of experience and 50+ certified consultants, Wizdin Solutions helps mid-market and enterprise organizations get the most from their Salesforce investment. We combine deep platform expertise with a consultative approach to deliver solutions that drive real business outcomes.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                From initial strategy through implementation and ongoing optimization, we partner with you every step of the way.
              </p>
              <Link to="/about">
                <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold">
                  Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid grid-cols-2 gap-4">
              {metrics.map((m, i) => (
                <div key={i} className="bg-card rounded-xl p-6 shadow-enterprise text-center">
                  <div className="font-display font-bold text-3xl text-accent mb-1">{m.value}</div>
                  <div className="text-sm text-muted-foreground">{m.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading label="Our Services" title="Comprehensive Salesforce Solutions" description="We provide end-to-end Salesforce consulting services designed to align your CRM with your business goals." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="bg-card rounded-xl p-6 shadow-enterprise hover:shadow-enterprise-lg transition-shadow group"
              >
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <s.icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading label="Salesforce Expertise" title="Deep Knowledge Across the Salesforce Ecosystem" description="Our certified team has hands-on experience across every major Salesforce cloud and product." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {clouds.map((cloud, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-5 text-center shadow-enterprise hover:border-accent/40 transition-colors"
              >
                <Cloud className="h-8 w-8 text-accent mx-auto mb-3" />
                <span className="font-display font-semibold text-sm">{cloud}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading label="Industries We Serve" title="Domain Expertise That Matters" description="We understand the unique challenges and regulations of your industry." light />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map((ind, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10 rounded-xl p-6 text-primary-foreground text-center hover:bg-primary-foreground/15 transition-colors"
              >
                <span className="font-display font-semibold">{ind}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Wizdin */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading label="Why Wizdin" title="What Sets Us Apart" />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Certified Salesforce consultants with enterprise-grade expertise",
              "Proven methodology: Discovery → Design → Deliver → Optimize",
              "Transparent pricing with no hidden costs or surprises",
              "Dedicated project managers ensuring on-time, on-budget delivery",
              "Post-launch support and continuous improvement programs",
              "Industry-specific accelerators that reduce time-to-value",
            ].map((item, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <span className="text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading label="Client Stories" title="Trusted by Industry Leaders" />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 shadow-enterprise"
              >
                <Quote className="h-8 w-8 text-accent/30 mb-4" />
                <p className="text-foreground text-sm leading-relaxed mb-6">"{t.quote}"</p>
                <div>
                  <div className="font-display font-semibold text-sm">{t.author}</div>
                  <div className="text-muted-foreground text-xs">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-4">
              Ready to Transform Your Salesforce Experience?
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              Schedule a free consultation with our experts and discover how Wizdin Solutions can accelerate your business growth.
            </p>
            <Link to="/contact">
              <Button size="lg" className="gradient-accent text-accent-foreground font-semibold px-10 text-base shadow-enterprise-lg hover:opacity-90 transition-opacity">
                Book a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
