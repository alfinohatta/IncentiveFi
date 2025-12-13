import Section from "@/components/ui/section";

const partnerLogos = ["Protocol Labs", "EigenLayer", "Arbitrum", "Chainlink", "Optimism", "Pendle", "Ethena", "Sablier", "LlamaFolio"];

export default function Partners() {
  return (
    <Section id="partners">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Built Atop the Bedrock of DeFi
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md-text-xl">
                Our protocol is not an island. It is a composable primitive designed to deeply integrate with the most trusted and innovative infrastructure in the blockchain ecosystem. This ensures maximum security, cross-chain interoperability, and access to the deepest liquidity networks for our users.
            </p>
            <div className="mt-12 grid grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 lg:grid-cols-9">
                {partnerLogos.map(logo => (
                    <div key={logo} className="flex justify-center">
                        <div className="flex h-[70px] w-[120px] items-center justify-center rounded-lg bg-muted text-muted-foreground grayscale transition-all hover:grayscale-0 font-semibold text-md text-center">
                           {logo}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </Section>
  );
}
