import { Card, CardContent } from "@/components/ui/card";
import Section from "@/components/ui/section";

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From Illiquid Claims to Liquid Capital
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            IncentiveFi was born from a simple observation: a vast amount of value in the DeFi space is locked away in complex, illiquid positions. From vested tokens and staking rewards to future airdrop allocations, billions of dollars are inaccessible. We are on a mission to change that.
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed">
            We are building the essential infrastructure for a secondary market in DeFi claims. Our platform provides the tools for users to tokenize and trade these assets securely, bringing liquidity to the long tail of on-chain value. This enhances capital efficiency for individuals and protocols alike, fostering a more dynamic and robust DeFi ecosystem.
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
