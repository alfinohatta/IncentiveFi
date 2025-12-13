import { Card, CardContent } from "@/components/ui/card";
import Section from "@/components/ui/section";

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Unlocking the Future of DeFi Assets
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            IncentiveFi is a pioneering platform dedicated to creating a vibrant secondary market for DeFi claims. We empower users to trade, liquidate, and realize value from a wide range of on-chain positions that were previously illiquid.
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Our cutting-edge technology and user-centric design make it seamless to connect with buyers and sellers, unlocking new financial opportunities and enhancing capital efficiency across the decentralized ecosystem.
          </p>
        </div>
        <Card className="overflow-hidden shadow-lg aspect-[6/5] bg-muted flex items-center justify-center">
            <CardContent className="p-0">
                <div className="text-muted-foreground">Image removed</div>
            </CardContent>
        </Card>
      </div>
    </Section>
  );
}
