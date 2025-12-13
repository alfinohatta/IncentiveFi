import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { ArrowRightLeft, CandlestickChart, ShieldCheck } from "lucide-react";

const services = [
    {
        icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
        title: "Claim Tokenization",
        description: "Convert any verifiable on-chain claim—vesting schedules, SAFTs, or airdrop allocations—into a tradable NFT. Our factory contract makes minting seamless and gas-efficient.",
        imageId: "service-1"
    },
    {
        icon: <CandlestickChart className="w-8 h-8 text-primary" />,
        title: "Peer-to-Peer Marketplace",
        description: "Engage in open and transparent price discovery. Our order book-style marketplace allows for limit orders, auctions, and direct offers, giving you full control over your trading strategy.",
        imageId: "service-2"
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-primary" />,
        title: "Smart Contract Settlement",
        description: "Trade with confidence. All transactions are managed by fully audited, non-custodial smart contracts that ensure atomic settlement upon claim maturity or at a negotiated buyout price.",
        imageId: "service-3"
    }
]

export default function Services() {
  return (
    <Section id="services">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    A Full-Stack Solution for Claim Trading
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    We provide the end-to-end infrastructure needed to bring liquidity to previously illiquid on-chain assets.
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
