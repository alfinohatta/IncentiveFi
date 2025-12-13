import Section from "@/components/ui/section";

const partnerLogos = ["Innovatech", "QuantumLeap", "Vertex", "Aether", "Nexus"];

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
                {partnerLogos.map(logo => (
                    <div key={logo} className="flex justify-center">
                        <div className="flex h-[70px] w-[140px] items-center justify-center rounded-lg bg-muted text-muted-foreground grayscale transition-all hover:grayscale-0">
                           {logo}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </Section>
  );
}
