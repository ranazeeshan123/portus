import { Link } from "react-router-dom";
import logo from "@/assets/portus-nexus-logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <img src={logo} alt="Portus Nexus" className="h-28 w-auto" />
            </Link>
            <p className="text-muted-foreground mb-4 max-w-md">
              Your gateway to seamless digital operations. Connecting design, development, and operational excellence.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-accent transition-smooth">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-accent transition-smooth">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-accent transition-smooth">
                  About
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-accent transition-smooth">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-accent transition-smooth">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <p className="text-muted-foreground">
              Ready to build something exceptional?
            </p>
            <Link to="/#contact" className="text-accent hover:underline transition-smooth inline-block mt-2">
              Get in touch →
            </Link>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Portus Nexus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
