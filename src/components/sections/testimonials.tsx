import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Section from "@/components/ui/section";
import { placeholderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    name: "Alex Johnson",
    title: "DeFi Researcher",
    quote: "IncentiveFi is a game-changer. I was able to liquidate my vested tokens months ahead of schedule, which allowed me to reinvest in other promising projects. The process was seamless and secure.",
    imageId: "testimonial-1"
  },
  {
    name: "Sarah Lee",
    title: "Yield Farmer",
    quote: "Finally, a way to get upfront liquidity for my LP positions without having to unstake. The valuation tools are incredibly accurate and helped me get a fair price for my claims. Highly recommended!",
    imageId: "testimonial-2"
  },
  {
    name: "Mike Chen",
    title: "VC at Crypto Ventures",
    quote: "As an institutional player, IncentiveFi provides the security and robust framework we need. Their platform has become an essential tool for managing our portfolio's locked assets.",
    imageId: "testimonial-3"
  }
];

export default function Testimonials() {
  const getImage = (id: string) => placeholderImages.find(img => img.id === id);

  return (
    <Section id="testimonials" className="bg-secondary/50">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    What Our Users Say
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Hear from the community about how IncentiveFi is transforming their DeFi experience.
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
                    {testimonials.map((testimonial, index) => {
                        const image = getImage(testimonial.imageId);
                        return (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <div className="p-1">
                                <Card className="h-full shadow-lg">
                                    <CardContent className="p-6 flex flex-col justify-between h-full">
                                        <blockquote className="text-lg italic text-muted-foreground mb-6">
                                            "{testimonial.quote}"
                                        </blockquote>
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                                {image && <AvatarImage src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} />}
                                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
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
                    )})}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    </Section>
  );
}
