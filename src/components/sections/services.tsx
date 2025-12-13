import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { placeholderImages } from "@/lib/placeholder-images";
import { ArrowRightLeft, CandlestickChart, ShieldCheck } from "lucide-react";
import Image from "next/image";

const services = [
    {
        icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
        title: "Seamless Trading",
        description: "Instantly trade your future or locked DeFi claims for liquid assets. Our order book model ensures efficient price discovery.",
        imageId: "service-1"
    },
    {
        icon: <CandlestickChart className="w-8 h-8 text-primary" />,
        title: "Dynamic Valuation",
        description: "Leverage our advanced analytics and real-time data to accurately value your DeFi claims and make informed decisions.",
        imageId: "service-2"
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-primary" />,
        title: "Secure & Trustless",
        description: "All transactions are governed by audited smart contracts, eliminating counterparty risk and ensuring your assets are secure.",
        imageId: "service-3"
    }
]

export default function Services() {
  const getImage = (id: string) => placeholderImages.find(img => img.id === id);

  return (
    <Section id="services">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Our Core Offerings
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    We provide a comprehensive suite of tools to help you manage and monetize your DeFi assets effectively.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
                {services.map(service => {
                    const image = getImage(service.imageId);
                    return (
                        <Card key={service.title} className="text-center shadow-lg transition-shadow hover:shadow-xl">
                            {image && 
                                <div className="relative h-40 w-full overflow-hidden rounded-t-lg">
                                    <Image
                                        src={image.imageUrl}
                                        alt={image.description}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={image.imageHint}
                                    />
                                </div>
                            }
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
