import { Button } from "@/components/ui/button";
import Section from "@/components/ui/section";
import Link from "next/link";

export default function Careers() {
  return (
    <Section id="careers" className="bg-secondary/50">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Engineer the Bedrock of Future Finance
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                We are a focused, globally-distributed team of seasoned smart contract engineers, quantitative analysts, and DeFi strategists. Our collective obsession is solving the industry's most entrenched liquidity and capital formation problems. If you are a first-principles thinker driven by the challenge of creating novel financial primitives that will become the standard for on-chain value exchange, we invite you to build with us.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link href="#">Explore Roles in Protocol Engineering & Quant Research</Link>
            </Button>
        </div>
    </Section>
  );
}
