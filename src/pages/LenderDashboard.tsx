import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LoanCard } from "@/components/LoanCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Coins, Search, TrendingUp, Users, Wallet } from "lucide-react";
import { useState } from "react";
import { useGetTotalLoans, useGetLoan } from "@/hooks/useAgrobaseContract";

import { formatEther } from "viem";
import { useAccount } from "wagmi";

const LenderDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCrop, setFilterCrop] = useState("all");
  const { data: totalLoans } = useGetTotalLoans();
  const { address } = useAccount();

  const loanCount = totalLoans ? Number(totalLoans) : 0;
  const loanIds = Array.from({ length: loanCount }, (_, i) => i);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 flex items-center gap-3">
              <Coins className="h-10 w-10 text-secondary" />
              Lender Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse and fund farmer loan requests on Base Sepolia
            </p>
          </div>

          

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Wallet className="h-4 w-4" />
                  Your Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm font-mono truncate">{address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Not connected"}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Total Loans
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{loanCount}</div>
                <p className="text-xs text-muted-foreground">On Base Sepolia</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold">Base Sepolia</div>
                <p className="text-xs text-muted-foreground">Testnet</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
                  Blockchain Powered
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-primary">Web3</div>
                <p className="text-xs text-muted-foreground">Transparent & Secure</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Find Loan Requests</CardTitle>
              <CardDescription>Search and filter available funding opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by location..."
                    className="pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterCrop} onValueChange={setFilterCrop}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Filter by crop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Crops</SelectItem>
                    <SelectItem value="Maize">Maize</SelectItem>
                    <SelectItem value="Rice">Rice</SelectItem>
                    <SelectItem value="Cassava">Cassava</SelectItem>
                    <SelectItem value="Beans">Beans</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div>
            <h2 className="text-2xl font-bold mb-6">
              Available Loan Requests ({loanCount})
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loanIds.map((loanId) => (
                <LoanCardWrapper 
                  key={loanId} 
                  loanId={loanId} 
                  searchTerm={searchTerm}
                  filterCrop={filterCrop}
                />
              ))}
            </div>

            {loanCount === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">No loan requests available yet. Deploy the smart contract to get started.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

function LoanCardWrapper({ 
  loanId, 
  searchTerm, 
  filterCrop 
}: { 
  loanId: number; 
  searchTerm: string; 
  filterCrop: string; 
}) {
  const { data: loan } = useGetLoan(loanId);
  
  if (!loan) return null;

  const matchesSearch = loan.location.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesCrop = filterCrop === "all" || loan.cropType === filterCrop;
  
  if (!matchesSearch || !matchesCrop) return null;

  const amountNeeded = Number(formatEther(loan.amountNeeded));
  const amountFunded = Number(formatEther(loan.amountFunded));
  const status = loan.status === 0 ? "active" : loan.status === 1 ? "funded" : "completed";
  
  // Calculate days left from duration (assuming duration is in months)
  const daysLeft = Number(loan.duration) * 30;

  return (
    <LoanCard
      id={loanId.toString()}
      farmerName={`${loan.farmer.slice(0, 6)}...${loan.farmer.slice(-4)}`}
      cropType={loan.cropType}
      amountNeeded={amountNeeded}
      amountFunded={amountFunded}
      location={loan.location}
      duration={Number(loan.duration)}
      daysLeft={daysLeft}
      status={status as "active" | "funded"}
    />
  );
}

export default LenderDashboard;
