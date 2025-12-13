import { Card, CardContent } from "@/components/ui/card";
import Section from "@/components/ui/section";

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Unlocking On-Chain Capital Efficiency
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            The DeFi landscape is saturated with trillions of dollars in latent value—assets promised but not yet liquid. We identified a critical market inefficiency: vested founder tokens, locked staking rewards, pre-TGE airdrop allocations, and even future yields from complex structured products represent dormant capital. IncentiveFi was purpose-built to activate these assets.
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed">
            We are architecting the definitive protocol for a secondary market in on-chain claims. Our platform provides the sophisticated financial tooling necessary for tokenizing and trading these future-dated assets with cryptographic security and precision. By transforming illiquid contractual commitments into fully liquid, tradable instruments, we dramatically improve capital velocity for protocols, their core contributors, and the wider investor ecosystem. This is the next evolutionary step in DeFi market structure.
          </p>
        </div>
        <div className="flex items-center justify-center aspect-[6/5]">
            <div className="w-full h-full bg-muted rounded-lg shadow-lg flex items-center justify-center">
                <div className="text-muted-foreground"></div>
            </div>
        </div>
      </div>
    </Section>
  );
}
