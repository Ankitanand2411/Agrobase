import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { MapPin, Calendar, TrendingUp } from "lucide-react";
import { ethToUsd, formatUsd } from "@/lib/utils";

interface LoanCardProps {
  id: string;
  farmerName: string;
  cropType: string;
  amountNeeded: number;
  amountFunded: number;
  location: string;
  duration: number;
  daysLeft: number;
  status: "active" | "funded" | "completed";
}

export const LoanCard = ({
  id,
  farmerName,
  cropType,
  amountNeeded,
  amountFunded,
  location,
  duration,
  daysLeft,
  status,
}: LoanCardProps) => {
  const fundingPercentage = (amountFunded / amountNeeded) * 100;

  return (
    <Card className="hover:shadow-lg transition-all duration-300 border-border bg-gradient-to-br from-card to-card/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-1">{farmerName}</CardTitle>
            <CardDescription className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {location}
            </CardDescription>
          </div>
          <Badge variant={status === "active" ? "default" : "secondary"}>
            {status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">{cropType}</span>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Funding Progress</span>
            <span className="font-semibold text-foreground">
              {formatUsd(ethToUsd(amountFunded))} / {formatUsd(ethToUsd(amountNeeded))}
            </span>
          </div>
          <Progress value={fundingPercentage} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {fundingPercentage.toFixed(1)}% funded
          </p>
        </div>

        <div className="flex items-center justify-between text-sm pt-2 border-t border-border">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{daysLeft} days left</span>
          </div>
          <span className="text-muted-foreground">{duration} month loan</span>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button asChild variant="outline" className="flex-1">
          <Link to={`/loans/${id}`}>View Details</Link>
        </Button>
        <Button variant="default" className="flex-1">
          Fund Now
        </Button>
      </CardFooter>
    </Card>
  );
};
