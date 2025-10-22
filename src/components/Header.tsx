import { Link } from "react-router-dom";
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sprout } from "lucide-react";

export const Header = () => {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Sprout className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AgroBase
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link 
              to="/farmer" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              For Farmers
            </Link>
            <Link 
              to="/lender" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              For Lenders
            </Link>
          </nav>

          <ConnectButton />
        </div>
      </div>
    </header>
  );
};
