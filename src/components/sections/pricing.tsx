import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
    {
        name: "Basic",
        price: "Free",
        description: "For individuals starting with DeFi claims.",
        features: ["Browse marketplace", "Trade up to 1 claim/month", "Basic support"],
        cta: "Get Started"
    },
    {
        name: "Pro",
        price: "$49",
        priceSuffix: "/ month",
        description: "For active traders and power users.",
        features: ["Unlimited trades", "Advanced analytics", "Priority support", "API access"],
        cta: "Choose Pro",
        isFeatured: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "For institutions and large-scale operations.",
        features: ["All Pro features", "Dedicated account manager", "Custom integrations", "On-chain AML/KYC"],
        cta: "Contact Sales"
    }
]

export default function Pricing() {
  return (
    <Section id="pricing">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Flexible Pricing for Everyone
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Choose the plan that's right for you and unlock the full potential of your DeFi assets.
                </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
                {pricingTiers.map(tier => (
                    <Card key={tier.name} className={`flex flex-col ${tier.isFeatured ? 'border-primary shadow-2xl' : 'shadow-lg'}`}>
                        <CardHeader>
                            <CardTitle>{tier.name}</CardTitle>
                            <CardDescription>{tier.description}</CardDescription>
                            <div>
                                <span className="text-4xl font-bold">{tier.price}</span>
                                {tier.priceSuffix && <span className="text-muted-foreground">{tier.priceSuffix}</span>}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <ul className="space-y-3">
                                {tier.features.map(feature => (
                                    <li key={feature} className="flex items-center">
                                        <Check className="h-5 w-5 text-primary mr-2" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                                <Link href="#">{tier.cta}</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </Section>
  );
}
