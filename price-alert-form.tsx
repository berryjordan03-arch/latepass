import { useState } from "react";
import { Bell, Mail, DollarSign, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface PriceAlertFormProps {
  eventId: string;
  eventName: string;
  currentLowest: number;
  onSubmit: (email: string, targetPrice: number) => Promise<void>;
}

export function PriceAlertForm({ eventId, eventName, currentLowest, onSubmit }: PriceAlertFormProps) {
  const [email, setEmail] = useState("");
  const [targetPrice, setTargetPrice] = useState(Math.floor(currentLowest * 0.9));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !targetPrice) {
      toast({
        title: "Missing information",
        description: "Please enter your email and target price.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(email, targetPrice);
      setIsSuccess(true);
      toast({
        title: "Alert created!",
        description: `We'll email you when tickets drop below $${targetPrice}.`,
      });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Card className="bg-success/10 border-success/30">
        <CardContent className="pt-6 text-center">
          <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
          <h3 className="font-display font-semibold text-lg mb-2">Alert Set!</h3>
          <p className="text-sm text-muted-foreground">
            We'll email you at <span className="font-medium">{email}</span> when tickets for this event drop below ${targetPrice}.
          </p>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => setIsSuccess(false)}
            data-testid="button-set-another-alert"
          >
            Set another alert
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-display">
          <Bell className="h-5 w-5" />
          Set Price Alert
        </CardTitle>
        <CardDescription>
          Get notified when ticket prices drop below your target.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="input-alert-email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetPrice" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Notify me when price drops below
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="targetPrice"
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="pl-7"
                min={1}
                required
                data-testid="input-alert-price"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Current lowest price: ${currentLowest.toFixed(0)}
            </p>
          </div>

          <Button
            type="submit"
            className="w-full gap-2"
            disabled={isSubmitting}
            data-testid="button-create-alert"
          >
            <Bell className="h-4 w-4" />
            {isSubmitting ? "Creating alert..." : "Create Price Alert"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
