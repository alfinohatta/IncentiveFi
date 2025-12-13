import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
    {
        name: "Retail Trader",
        price: "0.5%",
        priceSuffix: " per trade",
        description: "For individuals seeking to optimize their DeFi portfolio and unlock liquidity.",
        features: ["Access to all public markets", "Unlimited browsing and bidding", "Standard Discord & email support", "Portfolio tracking and analytics"],
        cta: "Start Trading"
    },
    {
        name: "Power User",
        price: "0.2%",
        priceSuffix: " per trade",
        description: "For active traders, airdrop hunters, and market makers.",
        features: ["Substantially reduced trading fees", "Full API access for automated strategies", "Priority support with <1hr response", "Advanced on-chain analytics and export"],
        cta: "Unlock Pro Features",
        isFeatured: true
    },
    {
        name: "Institution & Protocol",
        price: "Custom",
        description: "For funds, protocols, and large-scale treasury management.",
        features: ["All Pro features included", "Bespoke integration & smart contract support", "Dedicated account and technical manager", "Access to OTC desk for block trades"],
        cta: "Contact Institutional Sales"
    }
]

export default function Pricing() {
  return (
    <Section id="pricing">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Transparent and Simple Pricing
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Our fee structure is designed to be fair, straightforward, and aligned with your success. No hidden costs, no subscription fees. Only pay when you trade.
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
