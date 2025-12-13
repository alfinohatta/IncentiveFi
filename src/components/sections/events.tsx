import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { placeholderImages } from "@/lib/placeholder-images";
import { Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const eventImage = placeholderImages.find(img => img.id === 'event-1');

export default function Events() {
  return (
    <Section id="events">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Upcoming Events
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Join us at industry-leading events to learn more about the future of DeFi and IncentiveFi's role in it.
                </p>
            </div>
            <Card className="overflow-hidden shadow-lg transition-shadow hover:shadow-xl">
                <CardContent className="p-0">
                    <div className="grid md:grid-cols-2">
                        {eventImage && (
                        <div className="relative h-64 md:h-full">
                             <Image
                                src={eventImage.imageUrl}
                                alt={eventImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={eventImage.imageHint}
                            />
                        </div>
                        )}
                        <div className="p-8">
                            <h3 className="text-2xl font-bold">DeFiCON Global 2024</h3>
                            <p className="mt-2 text-muted-foreground">
                                A premier gathering of developers, investors, and enthusiasts in the decentralized finance space.
                            </p>
                            <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span>October 26-28, 2024</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    <span>Virtual & Live in Dubai</span>
                                </div>
                            </div>
                            <Button asChild size="lg" className="mt-8">
                                <Link href="#">Register Now</Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </Section>
  );
}
