import { Button } from "@/components/ui/button";
import Section from "@/components/ui/section";
import Link from "next/link";

export default function Careers() {
  return (
    <Section id="careers" className="bg-secondary/50">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Build the Future of On-Chain Finance
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                We are a team of builders, innovators, and DeFi natives dedicated to solving some of the industry's most challenging problems. If you are driven by the prospect of creating truly novel financial primitives and empowering users, you'll feel right at home.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link href="#">Explore Engineering & Research Roles</Link>
            </Button>
        </div>
    </Section>
  );
}
