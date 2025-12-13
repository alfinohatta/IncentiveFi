import Section from "@/components/ui/section";
import { cn } from "@/lib/utils";

const partners = [
    { name: "Protocol Labs", lane: 1, speed: "normal" },
    { name: "EigenLayer", lane: 2, speed: "fast" },
    { name: "Arbitrum", lane: 3, speed: "slow" },
    { name: "Chainlink", lane: 1, speed: "fast" },
    { name: "Optimism", lane: 2, speed: "normal" },
    { name: "Pendle", lane: 3, speed: "fast" },
    { name: "Ethena", lane: 1, speed: "slow" },
    { name: "Sablier", lane: 2, speed: "fast" },
    { name: "LlamaFolio", lane: 3, speed: "normal" },
    { name: "Gauntlet", lane: 1, speed: "normal" },
    { name: "ConsenSys", lane: 2, speed: "slow" },
    { name: "Wintermute", lane: 3, speed: "fast" },
];

export default function Partners() {
  return (
    <Section id="partners" className="relative !py-24 sm:!py-32 md:!py-40 overflow-hidden bg-gradient-to-b from-secondary/50 to-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--primary-rgb),0.1),transparent_70%)]"></div>
        <div className="highway-grid"></div>
      </div>
      <div className="container relative z-10 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Powering the Protocol Economy
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Our protocol is not an island. We are a composable primitive, deeply integrated with the most trusted and innovative infrastructure in DeFi. This ensures maximum security, cross-chain interoperability, and access to the deepest liquidity networks.
        </p>
      </div>
      <div className="relative z-10 mt-20 h-48 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="absolute inset-0">
          {[1, 2, 3].map((lane) => (
            <div key={`lane-${lane}`} className={`absolute top-0 flex w-full animate-highway-lane-${lane % 2 === 0 ? 'reverse' : 'normal'}`}>
              <div className="flex w-max flex-shrink-0 items-center gap-12 px-6">
                {partners.filter(p => p.lane === lane).map((partner, index) => (
                    <PartnerLogo key={`${partner.name}-${index}`} name={partner.name} />
                ))}
              </div>
              <div className="flex w-max flex-shrink-0 items-center gap-12 px-6">
                {partners.filter(p => p.lane === lane).map((partner, index) => (
                    <PartnerLogo key={`duplicate-${partner.name}-${index}`} name={partner.name} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const PartnerLogo = ({ name }: { name: string }) => {
    return (
        <div className="flex h-[70px] w-[140px] items-center justify-center rounded-lg bg-card/60 backdrop-blur-sm border border-border/50 text-card-foreground shadow-md transition-all hover:border-primary hover:shadow-primary/20 hover:scale-105 font-semibold text-md text-center">
           {name}
        </div>
    )
}