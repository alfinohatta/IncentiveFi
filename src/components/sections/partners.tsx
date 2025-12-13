import Section from "@/components/ui/section";

const partners = [
    { name: "Protocol Labs" },
    { name: "EigenLayer" },
    { name: "Arbitrum" },
    { name: "Chainlink" },
    { name: "Optimism" },
    { name: "Pendle" },
    { name: "Ethena" },
    { name: "Sablier" },
    { name: "LlamaFolio" },
    { name: "Gauntlet" },
    { name: "ConsenSys" },
    { name: "Wintermute" },
    { name: "Paradigm" },
    { name: "a16z Crypto" },
    { name: "Framework" },
    { name: "Electric Capital" }
];

const lanePartners = [
    [...partners.slice(0, 8), ...partners.slice(0, 8)],
    [...partners.slice(8, 16), ...partners.slice(8, 16)],
    [...partners.slice(4, 12), ...partners.slice(4, 12)],
]

export default function Partners() {
  return (
    <Section id="partners" className="relative !py-24 sm:!py-32 md:!py-40 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background to-secondary/20" />
      <div className="container relative z-10 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Powering the Protocol Economy
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Our protocol is not an island. We are a composable primitive, deeply integrated with the most trusted and innovative infrastructure in DeFi. This ensures maximum security, cross-chain interoperability, and access to the deepest liquidity networks.
        </p>
      </div>
      <div className="relative z-10 mt-20 flex flex-col gap-8 h-64 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {lanePartners.map((lane, laneIndex) => (
            <div 
              key={`lane-${laneIndex}`}
              className="flex w-max"
            >
              <div
                className={`flex items-center shrink-0 ${laneIndex % 2 === 0 ? 'animate-highway-lane-normal' : 'animate-highway-lane-reverse'}`}
                style={{ animationDuration: `${25 + laneIndex * 15}s` }}
              >
                {lane.map((partner, index) => (
                    <PartnerLogo key={`${partner.name}-1-${index}`} name={partner.name} />
                ))}
              </div>
              <div
                className={`flex items-center shrink-0 ${laneIndex % 2 === 0 ? 'animate-highway-lane-normal' : 'animate-highway-lane-reverse'}`}
                style={{ animationDuration: `${25 + laneIndex * 15}s` }}
              >
                {lane.map((partner, index) => (
                    <PartnerLogo key={`${partner.name}-2-${index}`} name={partner.name} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </Section>
  );
}

const PartnerLogo = ({ name }: { name: string }) => {
    return (
        <div className="flex-shrink-0 mx-6 h-[70px] w-[160px] flex items-center justify-center rounded-lg bg-card/60 backdrop-blur-sm border border-border/50 text-card-foreground shadow-md transition-all hover:border-primary hover:shadow-primary/20 hover:scale-105 font-semibold text-md text-center">
           {name}
        </div>
    )
}