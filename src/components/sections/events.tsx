import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Calendar, MapPin, Mic } from "lucide-react";
import Link from "next/link";

export default function Events() {
  return (
    <Section id="events">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Contributing to the Protocol Discourse
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Our team is deeply enmeshed in the research and development of DeFi. We actively participate in industry events, not just as speakers, but as collaborators. Find us to debate the future of on-chain derivatives, capital efficiency, and decentralized governance.
                </p>
            </div>
            <Card className="overflow-hidden shadow-lg transition-shadow hover:shadow-xl">
                <CardContent className="p-0">
                    <div className="grid md:grid-cols-2">
                        <div className="p-8 md:order-2">
                            <h3 className="text-2xl font-bold">ETHCC Brussels 2025: Technical Workshop</h3>
                            <p className="mt-2 text-muted-foreground">
                                Our Protocol Lead will conduct a hands-on workshop on "Composing Financial NFTs: Beyond Simple Ownership." We will deep-dive into ERC-6551 and how it can be used to create nested, yield-bearing claims.
                            </p>
                            <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span>July 25, 2025 - 11:00 AM CET</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    <span>DevHub Stage, Brussels Expo</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mic className="h-4 w-4 text-primary" />
                                    <span>Track: DeFi & Financial Innovation</span>
                                </div>
                            </div>
                            <Button asChild size="lg" className="mt-8">
                                <Link href="#">Add to Luma Calendar</Link>
                            </Button>
                        </div>
                        <div className="relative h-64 md:h-full bg-muted flex items-center justify-center">
                           <div className="text-muted-foreground"></div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </Section>
  );
}
