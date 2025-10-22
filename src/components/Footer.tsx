import { Link } from "react-router-dom";
import { Github, Twitter, Globe } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-3 text-foreground">AgroBase</h3>
            <p className="text-muted-foreground text-sm">
              Empowering African farmers through transparent Web3 finance on Base.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/farmer" className="text-muted-foreground hover:text-primary transition-colors">
                  For Farmers
                </Link>
              </li>
              <li>
                <Link to="/lender" className="text-muted-foreground hover:text-primary transition-colors">
                  For Lenders
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-foreground">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 AgroBase. Built on Base L2. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
