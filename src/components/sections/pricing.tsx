import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

const tiers = [
  {
    name: "Developer",
    price: "Free",
    description: "For individuals and hobbyists getting started with AI agents.",
    features: ["1 Active Agent", "Limited Backtesting", "Community Support"],
    cta: "Start for Free",
  },
  {
    name: "Professional",
    price: "$99/mo",
    description: "For serious traders and asset managers.",
    features: ["10 Active Agents", "Unlimited Backtesting", "Priority Support", "Advanced Analytics"],
    cta: "Choose Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For institutions and teams requiring advanced capabilities.",
    features: ["Unlimited Agents", "Dedicated Infrastructure", "24/7 Support", "On-chain Audits"],
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Flexible Plans for Every Strategist
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            Choose the plan that fits your needs. Scale up as your strategies and assets grow.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`group flex flex-col transition-all duration-300 hover:shadow-2xl [transform-style:preserve-3d] ${tier.popular ? 'border-primary ring-2 ring-primary shadow-primary/20 hover:[transform:rotateY(-10deg)_rotateX(10deg)]' : 'hover:[transform:rotateY(10deg)_rotateX(10deg)]'}`}>
              {tier.popular && (
                <div className="absolute -top-4 right-4 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground [transform:translateZ(20px)] transition-transform duration-300 group-hover:scale-110">
                    <Star className="h-4 w-4" />
                    Most Popular
                </div>
              )}
              <CardHeader className="text-center [transform-style:preserve-3d]">
                <CardTitle className="font-headline text-3xl [transform:translateZ(20px)]">{tier.name}</CardTitle>
                <p className="text-5xl font-bold [transform:translateZ(20px)]">{tier.price}</p>
                <CardDescription className="text-lg [transform:translateZ(20px)]">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow [transform-style:preserve-3d] [transform:translateZ(20px)]">
                <ul className="space-y-4 text-lg">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="mr-3 h-6 w-6 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="[transform-style:preserve-3d] [transform:translateZ(20px)]">
                <Button size="lg" className="w-full" variant={tier.popular ? "default" : "outline"}>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
