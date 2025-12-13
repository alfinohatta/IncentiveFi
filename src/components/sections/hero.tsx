import { Button } from "@/components/ui/button";
import Section from "@/components/ui/section";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ThreeScene from "../three-scene";

export default function Hero() {
  return (
    <Section className="!pt-16 sm:!pt-20 md:!pt-24 lg:!pt-28">
      <div className="container">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              The Marketplace for <span className="text-primary">DeFi Claims</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
              Trade, liquidate, or claim value from your DeFi positions. IncentiveFi connects you with a secondary market for DeFi assets.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#marketplace">
                  Explore Marketplace
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#about">
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 w-full md:h-96">
            <ThreeScene />
          </div>
        </div>
      </div>
    </Section>
  );
}
