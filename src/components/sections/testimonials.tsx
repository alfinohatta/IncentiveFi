import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Section from "@/components/ui/section";

const testimonials = [
  {
    name: "0xdegen.eth",
    title: "Seed Investor & DeFi Analyst",
    quote: "IncentiveFi is an indispensable tool for managing early-stage investments. I offloaded 30% of my vested tokens to de-risk my initial position and recycled the capital into a new opportunity. This is capital efficiency maximized.",
    imageId: "testimonial-1"
  },
  {
    name: "Jenna",
    title: "Full-Time Airdrop Farmer",
    quote: "The ability to hedge against airdrop valuation swings is a complete game-changer. I sold a claim on my ZkSync allocation to lock in profits, completely avoiding the post-launch volatility. Essential for any serious farmer.",
    imageId: "testimonial-2"
  },
  {
    name: "Valhalla Ventures",
    title: "DeFi-Native Venture Fund",
    quote: "We use IncentiveFi for early, on-chain exposure to protocols we believe in, even before their tokens are liquid. The platform's security architecture and transparent order books make it a trusted source of alpha for our fund.",
    imageId: "testimonial-3"
  },
   {
    name: "Merit Circle DAO",
    title: "Gaming DAO Treasury Manager",
    quote: "Our treasury had significant locked assets from ecosystem partnerships. IncentiveFi allowed us to create a liquid market for claims on these assets, funding three new incubation projects without touching our core holdings.",
    imageId: "testimonial-4"
  }
];

export default function Testimonials() {
  return (
    <Section id="testimonials" className="bg-secondary/50">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Trusted by On-Chain Natives
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    From anon farmers to leading venture funds, see how our users are leveraging IncentiveFi to execute sophisticated financial strategies and unlock capital.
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
