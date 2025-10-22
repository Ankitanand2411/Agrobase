import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContractAlert() {
  return (
    <Alert variant="destructive" className="mb-6">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Smart Contract Not Deployed</AlertTitle>
      <AlertDescription className="mt-2">
        <p className="mb-3">
          The AgroBase smart contract needs to be deployed to Base Sepolia testnet. 
          Update the contract address in <code className="bg-muted px-1 py-0.5 rounded">src/config/contracts.ts</code>
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <a 
              href="https://docs.base.org/docs/tools/hardhat" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Deploy Guide
            </a>
          </Button>
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <a 
              href="https://sepolia.basescan.org/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Base Sepolia Explorer
            </a>
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
