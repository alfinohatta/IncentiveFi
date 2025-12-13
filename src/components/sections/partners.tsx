import Section from "@/components/ui/section";
import { placeholderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const partnerIds = ["partner-1", "partner-2", "partner-3", "partner-4", "partner-5"];
const partners = placeholderImages.filter(img => partnerIds.includes(img.id));

export default function Partners() {
  return (
    <Section id="partners">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Trusted by Leading Protocols
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                We collaborate with the most innovative projects in the DeFi ecosystem to unlock value and drive growth.
            </p>
            <div className="mt-12 grid grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 md:grid-cols-5">
                {partners.map(partner => (
                    <div key={partner.id} className="flex justify-center">
                        <Image
                            src={partner.imageUrl}
                            alt={partner.description}
                            width={140}
                            height={70}
                            className="object-contain grayscale transition-all hover:grayscale-0"
                            data-ai-hint={partner.imageHint}
                        />
                    </div>
                ))}
            </div>
        </div>
    </Section>
  );
}
