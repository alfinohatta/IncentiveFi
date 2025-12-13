import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { ArrowRightLeft, CandlestickChart, ShieldCheck } from "lucide-react";

const services = [
    {
        icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
        title: "Claim Tokenization Engine",
        description: "Our permissionless factory contract wraps any verifiable on-chain claim—vesting schedules, airdrop allocations, or protocol points—into a composable, tradable NFT (ERC-721 or ERC-1155).",
        imageId: "service-1"
    },
    {
        icon: <CandlestickChart className="w-8 h-8 text-primary" />,
        title: "Peer-to-Peer Order Books",
        description: "Engage in transparent price discovery. Our on-chain central limit order book (CLOB) supports limit orders, auctions, and direct offers, giving you granular control over your trading strategy.",
        imageId: "service-2"
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-primary" />,
        title: "Trustless Atomic Settlement",
        description: "Execute trades with cryptographic certainty. All transactions are governed by fully audited, non-custodial smart contracts that guarantee atomic, peer-to-peer settlement.",
        imageId: "service-3"
    }
]

export default function Services() {
  return (
    <Section id="services">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    The End-to-End Protocol for Claim Trading
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    We provide the complete, vertically-integrated infrastructure required to transform illiquid, future-dated on-chain assets into liquid, present-day markets.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
                {services.map(service => {
                    return (
                        <Card key={service.title} className="text-center shadow-lg transition-shadow hover:shadow-xl">
                             <div className="relative h-40 w-full overflow-hidden rounded-t-lg bg-muted flex items-center justify-center">
                                <div className="text-muted-foreground"></div>
                            </div>
                            <CardHeader className="items-center">
                                <div className="bg-primary/10 p-3 rounded-full mb-4">
                                    {service.icon}
                                </div>
                                <CardTitle>{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{service.description}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    </Section>
  );
}
