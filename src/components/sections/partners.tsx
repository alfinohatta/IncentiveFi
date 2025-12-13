import Section from "@/components/ui/section";

const partnerLogos = ["Protocol Labs", "EigenLayer", "Arbitrum", "Chainlink", "Optimism", "Pendle", "Ethena"];

export default function Partners() {
  return (
    <Section id="partners">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Integrated with the Fabric of DeFi
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Our platform leverages the most secure and innovative protocols in the blockchain ecosystem. This ensures maximum security, interoperability, and access to the deepest liquidity networks for our users.
            </p>
            <div className="mt-12 grid grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
                {partnerLogos.map(logo => (
                    <div key={logo} className="flex justify-center">
                        <div className="flex h-[70px] w-[140px] items-center justify-center rounded-lg bg-muted text-muted-foreground grayscale transition-all hover:grayscale-0 font-semibold text-lg">
                           {logo}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </Section>
  );
}
