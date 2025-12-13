import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
    {
        name: "Retail Speculator",
        price: "0.30%",
        priceSuffix: " Taker / 0.15% Maker",
        description: "For individuals seeking to hedge, speculate, or unlock liquidity from their on-chain assets.",
        features: ["Access to all public claim markets", "Gas-efficient order placement and cancellation", "Standard Discord & community support", "Basic portfolio and PnL tracking"],
        cta: "Enter Marketplace"
    },
    {
        name: "Pro Trader",
        price: "0.10%",
        priceSuffix: " Taker / 0.00% Maker",
        description: "For high-frequency traders, airdrop farmers, and market makers who demand performance.",
        features: ["Substantially reduced, volume-tiered fees", "Full REST and WebSocket API access", "Priority support with dedicated channel", "Advanced on-chain analytics & data export"],
        cta: "Access Pro Tier",
        isFeatured: true
    },
    {
        name: "Institution & Protocol",
        price: "Bespoke",
        priceSuffix: " & Rebates",
        description: "For funds, DAOs, and protocols requiring tailored liquidity and treasury solutions.",
        features: ["All Pro features included", "Custom smart contract integrations", "Dedicated technical account manager", "Access to RFQ/OTC desk for block trades"],
        cta: "Contact Institutional Sales"
    }
]

export default function Pricing() {
  return (
    <Section id="pricing">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Radically Transparent & Aligned Pricing
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Our revenue model is built on shared success. We charge zero listing fees, zero cancellation fees, and zero platform subscriptions. Our incentives are directly aligned with yours: we only succeed when you successfully trade.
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
                                {tier.priceSuffix && <p className="text-muted-foreground text-sm">{tier.priceSuffix}</p>}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <ul className="space-y-3">
                                {tier.features.map(feature => (
                                    <li key={feature} className="flex items-start">
                                        <Check className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />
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
