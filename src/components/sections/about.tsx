import { Card, CardContent } from "@/components/ui/card";
import Section from "@/components/ui/section";

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From Illiquid Promises to Tangible Assets
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            The DeFi landscape is filled with latent value—assets promised but not yet delivered. We saw a multi-billion dollar problem: vested tokens, locked staking rewards, and pre-TGE airdrop allocations are dead capital. IncentiveFi was engineered to breathe life into these assets.
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed">
            We are meticulously building the foundational layer for a robust secondary market in on-chain claims. Our platform provides sophisticated tools for tokenizing and trading these future assets securely and efficiently. By transforming illiquid commitments into liquid instruments, we enhance capital velocity for protocols, investors, and contributors, building a more dynamic and resilient DeFi ecosystem for everyone.
          </p>
        </div>
        <Card className="overflow-hidden shadow-lg aspect-[6/5] bg-muted flex items-center justify-center">
            <CardContent className="p-0">
                <div className="text-muted-foreground"></div>
            </CardContent>
        </Card>
      </div>
    </Section>
  );
}
