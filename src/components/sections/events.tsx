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
                    Connect With Us Live
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Our team is deeply embedded in the DeFi community and frequently contributes to the discourse at major industry events. Find us at our next conference to discuss the future of DeFi liquidity and claims trading.
                </p>
            </div>
            <Card className="overflow-hidden shadow-lg transition-shadow hover:shadow-xl">
                <CardContent className="p-0">
                    <div className="grid md:grid-cols-2">
                        <div className="relative h-64 md:h-full bg-muted flex items-center justify-center">
                           <div className="text-muted-foreground"></div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-bold">Panel Discussion at ETHDenver 2025</h3>
                            <p className="mt-2 text-muted-foreground">
                                Our Head of Research will join a panel on "Financial Primitives for a Post-Airdrop World," exploring new mechanisms for value accrual and liquidity.
                            </p>
                            <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span>February 28, 2025 - 2:00 PM MST</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    <span>#BUIDLHub Stage, National Western Complex</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mic className="h-4 w-4 text-primary" />
                                    <span>Session: The Future of On-Chain Derivatives & Points Markets</span>
                                </div>
                            </div>
                            <Button asChild size="lg" className="mt-8">
                                <Link href="#">Add to Google Calendar</Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </Section>
  );
}
