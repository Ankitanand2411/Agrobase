import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, MapPin, TrendingUp, User, Shield, ExternalLink } from "lucide-react";
import { useAccount } from "wagmi";
import { useGetLoan, useGetLoanFunders, useFundLoan } from "@/hooks/useAgrobaseContract";

import { formatEther } from "viem";
import { ethToUsd, formatUsd, usdToEth } from "@/lib/utils";

const LoanDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const { isConnected } = useAccount();
  const [fundAmount, setFundAmount] = useState("");
  
  const loanId = id ? parseInt(id) : undefined;
  const { data: loan, refetch } = useGetLoan(loanId);
  const { data: funders } = useGetLoanFunders(loanId);
  const { fundLoan, isPending, isConfirming, isSuccess } = useFundLoan();

  useEffect(() => {
    if (isSuccess) {
      toast({
        title: "Funding Successful!",
        description: `You funded ${formatUsd(parseFloat(fundAmount))} to this loan`,
      });
      setFundAmount("");
      refetch();
    }
  }, [isSuccess, fundAmount, toast, refetch]);

  const handleFund = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to fund this loan",
        variant: "destructive",
      });
      return;
    }

    if (!fundAmount || parseFloat(fundAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid funding amount",
        variant: "destructive",
      });
      return;
    }

    if (!loanId) return;

    try {
      // Convert USD to ETH before sending to contract
      const ethAmount = usdToEth(parseFloat(fundAmount));
      await fundLoan(loanId, ethAmount.toString());
    } catch (error: any) {
      toast({
        title: "Transaction Failed",
        description: error.message || "Failed to fund loan",
        variant: "destructive",
      });
    }
  };

  if (!loan) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4">
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">Loading loan details...</p>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const amountNeeded = Number(formatEther(loan.amountNeeded));
  const amountFunded = Number(formatEther(loan.amountFunded));
  const fundingPercentage = (amountFunded / amountNeeded) * 100;
  const status = loan.status === 0 ? "active" : loan.status === 1 ? "funded" : "completed";
  const daysLeft = Number(loan.duration) * 30;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="mb-6">
            <Link to="/lender">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>

          

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-3xl mb-2">Loan #{id}</CardTitle>
                      <CardDescription className="flex items-center gap-2 text-base">
                        <MapPin className="h-4 w-4" />
                        {loan.location}
                      </CardDescription>
                    </div>
                    <Badge variant={status === "active" ? "default" : "secondary"} className="text-sm">
                      {status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      <span className="text-xl font-semibold">{loan.cropType}</span>
                    </div>
                    <p className="text-muted-foreground">{loan.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Farm Size</p>
                      <p className="text-lg font-semibold">{loan.farmSize}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Loan Duration</p>
                      <p className="text-lg font-semibold">{loan.duration.toString()} months</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Days Left</p>
                      <p className="text-lg font-semibold">{daysLeft} days</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Created</p>
                      <p className="text-lg font-semibold">
                        {new Date(Number(loan.timestamp) * 1000).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Funding Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-2xl font-bold">{formatUsd(ethToUsd(amountFunded))}</span>
                      <span className="text-muted-foreground">of {formatUsd(ethToUsd(amountNeeded))}</span>
                    </div>
                    <Progress value={fundingPercentage} className="h-3" />
                    <p className="text-sm text-muted-foreground mt-2">
                      {fundingPercentage.toFixed(1)}% funded • {amountFunded.toFixed(4)} / {amountNeeded.toFixed(4)} ETH
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{funders?.length || 0}</p>
                      <p className="text-xs text-muted-foreground">Contributors</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{formatUsd(ethToUsd(amountNeeded - amountFunded))}</p>
                      <p className="text-xs text-muted-foreground">to go</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{daysLeft}</p>
                      <p className="text-xs text-muted-foreground">Days left</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Tabs defaultValue="transactions">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="transactions">Transactions</TabsTrigger>
                  <TabsTrigger value="farmer">Farmer Profile</TabsTrigger>
                </TabsList>
                <TabsContent value="transactions">
                  <Card>
                    <CardHeader>
                      <CardTitle>Transaction History</CardTitle>
                      <CardDescription>All contributions to this loan</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {funders && funders.length > 0 ? (
                          funders.map((funder: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <User className="h-8 w-8 text-primary" />
                                <div>
                                  <p className="font-mono text-sm">
                                    {funder.funder.slice(0, 6)}...{funder.funder.slice(-4)}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {new Date(Number(funder.timestamp) * 1000).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                               <div className="text-right">
                                <p className="font-bold text-primary">
                                  {formatUsd(ethToUsd(Number(formatEther(funder.amount))))}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {formatEther(funder.amount)} ETH
                                </p>
                                <a
                                  href={`https://sepolia.basescan.org/address/${funder.funder}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
                                >
                                  View on Explorer <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground text-center py-4">No contributions yet</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="farmer">
                  <Card>
                    <CardHeader>
                      <CardTitle>Farmer Profile</CardTitle>
                      <CardDescription>Blockchain verified information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="pt-4">
                        <p className="text-sm text-muted-foreground mb-2">Wallet Address</p>
                        <code className="text-xs bg-muted px-3 py-2 rounded block font-mono break-all">
                          {loan.farmer}
                        </code>
                        <a
                          href={`https://sepolia.basescan.org/address/${loan.farmer}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline flex items-center gap-1 mt-2"
                        >
                          View on Block Explorer <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Fund This Loan</CardTitle>
                  <CardDescription>Contribute to help this farmer succeed</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="fundAmount">Amount (USD)</Label>
                    <Input
                      id="fundAmount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={fundAmount}
                      onChange={(e) => setFundAmount(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Approximately {fundAmount ? usdToEth(parseFloat(fundAmount)).toFixed(4) : '0.0000'} ETH
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Button
                      onClick={handleFund}
                      className="w-full"
                      size="lg"
                      disabled={!isConnected || isPending || isConfirming || status !== "active"}
                    >
                      {isPending || isConfirming 
                        ? "Processing..." 
                        : !isConnected 
                        ? "Connect Wallet" 
                        : status !== "active"
                        ? "Loan Not Active"
                        : "Fund Now"}
                    </Button>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setFundAmount(ethToUsd(0.01).toFixed(2))}
                      >
                        $25
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setFundAmount(ethToUsd(0.05).toFixed(2))}
                      >
                        $125
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setFundAmount(ethToUsd(amountNeeded - amountFunded).toFixed(2))}
                      >
                        Max
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Network</span>
                      <span className="font-medium">Base Sepolia</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Token</span>
                      <span className="font-medium">ETH (Testnet)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Blockchain Secured
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  This loan is secured by smart contracts on Base Sepolia. All transactions are transparent and verifiable on-chain.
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

export default LoanDetail;
