import { Button } from "@/components/ui/button";
import Section from "@/components/ui/section";
import Link from "next/link";

export default function Careers() {
  return (
    <Section id="careers" className="bg-secondary/50">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Design the Future of On-Chain Finance
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                We are a small, agile team of builders, researchers, and DeFi natives obsessed with solving the industry's most complex liquidity challenges. If you are driven by the prospect of creating novel financial primitives that empower users and redefine capital efficiency, we want to hear from you.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link href="#">View Open Roles in Engineering & Research</Link>
            </Button>
        </div>
    </Section>
  );
}
