import { Button } from "@/components/ui/button";
import Section from "@/components/ui/section";
import Link from "next/link";

export default function Careers() {
  return (
    <Section id="careers" className="bg-secondary/50">
        <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Join Our Mission
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                We're looking for passionate individuals to help us build the future of decentralized finance. If you're excited about innovation and creating value, we want to hear from you.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link href="#">View Open Positions</Link>
            </Button>
        </div>
    </Section>
  );
}
