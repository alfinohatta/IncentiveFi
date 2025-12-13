import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Section from "@/components/ui/section";

const testimonials = [
  {
    name: "Alex Johnson",
    title: "Seed Investor @ Protocol X",
    quote: "IncentiveFi is a game-changer for early-stage investors. I was able to hedge a portion of my seed investment by selling a claim on my future tokens. This de-risked my position and gave me capital to deploy elsewhere. Brilliant.",
    imageId: "testimonial-1"
  },
  {
    name: "Sarah Lee",
    title: "Airdrop Farmer",
    quote: "Farming airdrops is competitive. IncentiveFi lets me lock in profits on my allocations before the token even launches. It's an essential tool for managing my portfolio and realizing gains without market volatility.",
    imageId: "testimonial-2"
  },
  {
    name: "Mike Chen",
    title: "Head of DeFi @ Crypto Ventures",
    quote: "We use IncentiveFi to gain early exposure to promising projects before their tokens are liquid. It provides a unique, market-driven way to invest in the future of an ecosystem. The platform's security and design are top-notch.",
    imageId: "testimonial-3"
  },
   {
    name: "DAO Contributor",
    title: "Governance at StableDAO",
    quote: "Our DAO's treasury had significant locked assets. Using IncentiveFi, we created a market for claims on these assets, providing immediate working capital for our operations without selling our core holdings. It's a powerful treasury management tool.",
    imageId: "testimonial-4"
  }
];

export default function Testimonials() {
  return (
    <Section id="testimonials" className="bg-secondary/50">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Trusted by the Community
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    From individual farmers to institutional funds, see how our users are leveraging IncentiveFi to unlock new financial strategies.
                </p>
            </div>
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent>
                    {testimonials.map((testimonial, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <div className="p-1">
                                <Card className="h-full shadow-lg flex flex-col">
                                    <CardContent className="p-6 flex-grow flex flex-col justify-between">
                                        <blockquote className="text-lg italic text-muted-foreground mb-6 flex-grow">
                                            "{testimonial.quote}"
                                        </blockquote>
                                        <div className="flex items-center gap-4 pt-4 border-t">
                                            <Avatar>
                                                <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold">{testimonial.name}</p>
                                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    </Section>
  );
}
