import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-display font-bold">W</span>
              </div>
              <span className="font-display font-bold text-lg">Wizdin Solutions</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Trusted Salesforce consulting partner helping enterprises transform their CRM strategy and drive measurable business growth.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Salesforce Implementation</Link></li>
              <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Custom Development</Link></li>
              <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Integration Services</Link></li>
              <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Managed Support</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link></li>
              <li><Link to="/expertise" className="hover:text-primary-foreground transition-colors">Expertise</Link></li>
              <li><Link to="/industries" className="hover:text-primary-foreground transition-colors">Industries</Link></li>
              <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms & Conditions</Link></li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-primary-foreground/70">info@wizdinsolutions.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} Wizdin Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
