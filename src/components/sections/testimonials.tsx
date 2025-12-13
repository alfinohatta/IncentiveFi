import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Section from "@/components/ui/section";

const testimonials = [
  {
    name: "0xdegen.eth",
    title: "Seed Investor & DeFi Analyst",
    quote: "IncentiveFi is an indispensable tool for active portfolio management. I offloaded 30% of my vested seed tokens from a recent investment to de-risk my initial position and immediately recycled that capital into a high-conviction liquid play. This is capital efficiency, actualized.",
    imageId: "testimonial-1"
  },
  {
    name: "Jenna",
    title: "Full-Time Airdrop & Points Farmer",
    quote: "The ability to hedge airdrop valuation swings is a complete game-changer. I tokenized and sold a claim on my ZkSync allocation two months before TGE, locking in profits that I then used to farm three other protocols. It's an essential tool for any serious farmer.",
    imageId: "testimonial-2"
  },
  {
    name: "Valhalla Ventures",
    title: "DeFi-Native Venture Fund",
    quote: "We use IncentiveFi for early, on-chain exposure to protocols we believe in, often before their tokens are publicly liquid. The platform's transparent order books and robust smart contract architecture make it a trusted source of pre-market alpha for our fund.",
    imageId: "testimonial-3"
  },
   {
    name: "Merit Circle DAO",
    title: "Gaming DAO Treasury Manager",
    quote: "Our treasury held significant locked assets from ecosystem partnerships. IncentiveFi's protocol allowed us to create a liquid secondary market for claims on these assets, funding three new game incubations without touching our core strategic holdings.",
    imageId: "testimonial-4"
  }
];

export default function Testimonials() {
  return (
    <Section id="testimonials" className="bg-secondary/50">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Trusted By Sophisticated On-Chain Actors
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    From pseudonymous super-farmers to the industry's leading venture funds, see how our users are leveraging the IncentiveFi protocol to execute novel financial strategies and unlock trapped capital.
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
                                            “{testimonial.quote}”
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
