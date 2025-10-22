import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Sprout, TrendingUp, AlertCircle } from "lucide-react";
import { useAccount } from "wagmi";
import { useCreateLoanRequest, useGetFarmerLoans, useGetLoan } from "@/hooks/useAgrobaseContract";

import { formatEther } from "viem";
import { ethToUsd, formatUsd, usdToEth } from "@/lib/utils";

const FarmerDashboard = () => {
  const { toast } = useToast();
  const { address, isConnected } = useAccount();
  const { createLoan, isPending, isConfirming, isSuccess } = useCreateLoanRequest();
  const { data: farmerLoanIds, refetch } = useGetFarmerLoans(address);
  
  const [formData, setFormData] = useState({
    cropType: "",
    amountNeeded: "",
    location: "",
    duration: "",
    description: "",
    farmSize: "",
  });

  useEffect(() => {
    if (isSuccess) {
      toast({
        title: "Loan Request Created!",
        description: "Your request has been submitted to the blockchain",
      });
      
      setFormData({
        cropType: "",
        amountNeeded: "",
        location: "",
        duration: "",
        description: "",
        farmSize: "",
      });
      
      refetch();
    }
  }, [isSuccess, toast, refetch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to create a loan request",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const ethAmount = usdToEth(parseFloat(formData.amountNeeded));
      await createLoan(
        formData.cropType,
        ethAmount.toString(),
        formData.location,
        parseInt(formData.duration),
        formData.description,
        formData.farmSize
      );
    } catch (error: any) {
      toast({
        title: "Transaction Failed",
        description: error.message || "Failed to create loan request",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 flex items-center gap-3">
              <Sprout className="h-10 w-10 text-primary" />
              Farmer Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Create loan requests and manage your funding
            </p>
          </div>

          

          {!isConnected && (
            <Card className="mb-8 border-destructive/50 bg-destructive/10">
              <CardContent className="py-4">
                <div className="flex items-center gap-2 text-destructive">
                  <AlertCircle className="h-5 w-5" />
                  <p className="font-medium">Please connect your wallet to access farmer features</p>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Create Loan Request</CardTitle>
                <CardDescription>
                  Submit a new funding request to Base Sepolia
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="cropType">Crop Type</Label>
                    <Select
                      value={formData.cropType}
                      onValueChange={(value) => setFormData({ ...formData, cropType: value })}
                      required
                    >
                      <SelectTrigger id="cropType">
                        <SelectValue placeholder="Select crop type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Maize">Maize</SelectItem>
                        <SelectItem value="Rice">Rice</SelectItem>
                        <SelectItem value="Cassava">Cassava</SelectItem>
                        <SelectItem value="Sorghum">Sorghum</SelectItem>
                        <SelectItem value="Millet">Millet</SelectItem>
                        <SelectItem value="Beans">Beans</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="amountNeeded">Amount Needed (USD)</Label>
                    <Input
                      id="amountNeeded"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.amountNeeded}
                      onChange={(e) => setFormData({ ...formData, amountNeeded: e.target.value })}
                      required
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Approximately {formData.amountNeeded ? usdToEth(parseFloat(formData.amountNeeded)).toFixed(4) : '0.0000'} ETH
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="City, Country"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="farmSize">Farm Size</Label>
                    <Input
                      id="farmSize"
                      placeholder="e.g., 2 hectares"
                      value={formData.farmSize}
                      onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="duration">Loan Duration (months)</Label>
                    <Select
                      value={formData.duration}
                      onValueChange={(value) => setFormData({ ...formData, duration: value })}
                      required
                    >
                      <SelectTrigger id="duration">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 months</SelectItem>
                        <SelectItem value="6">6 months</SelectItem>
                        <SelectItem value="9">9 months</SelectItem>
                        <SelectItem value="12">12 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your farming project and how the funds will be used..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg" 
                    disabled={!isConnected || isPending || isConfirming}
                  >
                    {isPending || isConfirming ? "Processing..." : "Submit Loan Request"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">My Loan Requests</CardTitle>
                  <CardDescription>Track your active and completed loans</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!isConnected ? (
                    <p className="text-muted-foreground text-sm">Connect wallet to view your loans</p>
                  ) : farmerLoanIds && farmerLoanIds.length > 0 ? (
                    farmerLoanIds.map((loanId: bigint) => (
                      <LoanDisplay key={loanId.toString()} loanId={Number(loanId)} />
                    ))
                  ) : (
                    <p className="text-muted-foreground text-sm">No loans created yet</p>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Network Info
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Network</span>
                    <span className="font-bold">Base Sepolia</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Token</span>
                    <span className="font-bold">ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <span className="font-bold text-primary">Testnet</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

function LoanDisplay({ loanId }: { loanId: number }) {
  const { data: loan } = useGetLoan(loanId);
  
  if (!loan) return null;
  
  const amountNeeded = formatEther(loan.amountNeeded);
  const amountFunded = formatEther(loan.amountFunded);
  const percentage = (Number(amountFunded) / Number(amountNeeded)) * 100;
  const status = loan.status === 0 ? "active" : loan.status === 1 ? "funded" : "completed";
  
  return (
    <Card className="border-border">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h4 className="font-semibold text-lg">{loan.cropType}</h4>
            <p className="text-sm text-muted-foreground">
              {formatUsd(ethToUsd(Number(amountFunded)))} / {formatUsd(ethToUsd(Number(amountNeeded)))} funded
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              status === "funded"
                ? "bg-primary/20 text-primary"
                : "bg-accent/20 text-accent-foreground"
            }`}
          >
            {status}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{loan.location}</span>
          <span className="text-primary font-semibold">
            {percentage.toFixed(0)}% funded
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default FarmerDashboard;
