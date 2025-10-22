import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Shield, Users, TrendingUp, Coins, Globe } from "lucide-react";
import heroImage from "@/assets/african-farmers-hero.jpg";
import farmerTechImage from "@/assets/farmer-technology.jpg";
import farmerCommunityImage from "@/assets/farmer-community.jpg";
import trustIcon from "@/assets/trust-icon.png";
import blockchainIcon from "@/assets/blockchain-icon.png";
import insuranceIcon from "@/assets/insurance-icon.png";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background z-0" />
        
        {}
        <div className="absolute top-0 left-0 w-full h-32 opacity-10 z-0">
          <div className="grid grid-cols-12 gap-4 h-full">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="bg-secondary h-full transform -skew-y-12" />
            ))}
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Empowering Farmers
              </span>
              <br />
              <span className="text-foreground">Through Web3 Finance</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Connecting <span className="text-secondary font-semibold">African farmers</span> with transparent microloans and weather insurance through blockchain technology
            </p>
            
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Globe className="h-4 w-4 text-secondary" />
              <span>Serving farming communities across Africa</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/farmer">I'm a Farmer</Link>
              </Button>
              <Button asChild variant="wallet" size="xl">
                <Link to="/lender">I Want to Fund</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">$2.4M+</div>
                <div className="text-sm text-muted-foreground mt-1">Total Funded</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">1,200+</div>
                <div className="text-sm text-muted-foreground mt-1">Farmers Helped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground mt-1">Repayment Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full mb-4">
              <span className="text-secondary font-semibold">Empowering African Agriculture</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Why Choose AgroBase?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for African farmers with fast, low-cost blockchain technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-border bg-card hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={farmerTechImage} 
                  alt="African farmer using mobile technology" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Blockchain Transparency</CardTitle>
                <CardDescription>Every transaction recorded on Base L2</CardDescription>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Track funds from lender to farmer with complete visibility. Smart contracts ensure trust and accountability for African communities.
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <img src={insuranceIcon} alt="Weather Insurance" className="w-24 h-24 object-contain" />
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Weather Insurance</CardTitle>
                <CardDescription>Automated protection for farmers</CardDescription>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Smart contracts automatically trigger payouts when weather conditions threaten African crops. No paperwork, instant relief.
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={farmerCommunityImage} 
                  alt="African farming community" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Build Credit</CardTitle>
                <CardDescription>On-chain reputation system</CardDescription>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Successful loan repayments mint Trust Badge NFTs, creating a decentralized credit score for better rates across Africa.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-2 text-primary">
                <Sprout className="h-6 w-6" />
                For Farmers
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Connect Wallet</h4>
                    <p className="text-muted-foreground">Link your MetaMask or Coinbase Wallet</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Create Loan Request</h4>
                    <p className="text-muted-foreground">Specify crop type, amount needed, and location</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Receive Funding</h4>
                    <p className="text-muted-foreground">Get funds directly to your wallet when goal is met</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-2 text-secondary">
                <Coins className="h-6 w-6" />
                For Lenders
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">1</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Connect Wallet</h4>
                    <p className="text-muted-foreground">Link your Web3 wallet to get started</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">2</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Browse Requests</h4>
                    <p className="text-muted-foreground">Explore verified farmer loan requests</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">3</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Fund & Track</h4>
                    <p className="text-muted-foreground">Contribute funds and monitor impact on-chain</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-secondary to-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 gap-4 h-full transform rotate-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white h-full" />
            ))}
          </div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
            Ready to Empower African Farmers?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands building financial inclusion across Africa through transparent blockchain technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="wallet" size="xl">
              <Link to="/farmer">Start as Farmer</Link>
            </Button>
            <Button asChild variant="wallet" size="xl">
              <Link to="/lender">Start Funding</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
