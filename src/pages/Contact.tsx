import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "Thank you for reaching out. Our team will contact you within 24 hours." });
    setForm({ name: "", email: "", company: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <section className="gradient-hero py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-glow text-sm font-semibold mb-4">Contact Us</span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-primary-foreground leading-[1.1] mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Whether you're planning a new Salesforce implementation or need help optimizing your existing setup, we're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="lg:col-span-3">
              <h2 className="font-display font-bold text-2xl mb-6">Book a Free Consultation</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Full Name *</label>
                    <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Smith" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Work Email *</label>
                    <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Company *</label>
                    <Input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Acme Inc." />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Phone</label>
                    <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">How can we help? *</label>
                  <Textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your Salesforce needs, timeline, and any specific challenges you're facing..." />
                </div>
                <Button type="submit" size="lg" className="gradient-accent text-accent-foreground font-semibold px-8 shadow-enterprise hover:opacity-90 transition-opacity">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }} className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="font-display font-semibold text-lg mb-4">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Email</div>
                      <div className="text-sm text-muted-foreground">info@wizdinsolutions.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Phone</div>
                      <div className="text-sm text-muted-foreground">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Office</div>
                      <div className="text-sm text-muted-foreground">123 Enterprise Blvd, Suite 400<br />San Francisco, CA 94105</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-secondary rounded-xl p-6">
                <h4 className="font-display font-semibold mb-2">What to Expect</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">1.</span> We'll respond within 24 hours</li>
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">2.</span> A discovery call to understand your needs</li>
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">3.</span> A tailored proposal with timeline & pricing</li>
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">4.</span> No obligation — just honest advice</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
