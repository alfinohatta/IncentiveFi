import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRightLeft } from "lucide-react";
import ThreeDodecahedron from "../three-dodecahedron";

const claims = [
  { id: 1, title: "LayerZero Pre-TGE Allocation (Top 0.1%)", platform: "LayerZero", value: "Est. 8,500 USDC", imageId: "marketplace-1", type: "airdrops" },
  { id: 2, title: "EigenLayer Restaked Points (2M+ Points)", platform: "EigenLayer", value: "Est. 15,200 USDC", imageId: "marketplace-2", type: "staking" },
  { id: 3, title: "Pendle PT-weETH Position (Mat. Dec 2024)", platform: "Pendle Finance", value: "12,500 USDC", imageId: "marketplace-3", type: "lp" },
  { id: 4, title: "VC Seed Tokens (12-mo Linear Vest)", platform: "NewChain Protocol", value: "35,000 USDC", imageId: "marketplace-4", type: "staking" },
  { id: 5, title: "Hyperlane Airdrop Allocation (Validator)", platform: "Hyperlane", value: "Est. 7,800 USDC", imageId: "marketplace-5", type: "airdrops" },
  { id: 6, title: "Ethena 20x Sharded USDe LP", platform: "Ethena Labs", value: "28,200 USDC", imageId: "marketplace-6", type: "lp" },
]

export default function Marketplace() {
  return (
    <Section id="marketplace" className="bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                The On-Chain Claims Order Book
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Browse live, executable orders for tokenized claims. Acquire alpha at a discount or unlock immediate liquidity from your future assets. The market sets the price.
            </p>
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="all">All Markets</TabsTrigger>
            <TabsTrigger value="staking">Vesting & Points</TabsTrigger>
            <TabsTrigger value="airdrops">Airdrops</TabsTrigger>
            <TabsTrigger value="lp">Yield Positions</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.map((claim) => (
                <ClaimCard key={claim.id} {...claim} title={claim.title || ''} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="staking">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'staking').map((claim) => (
                <ClaimCard key={claim.id} {...claim} title={claim.title || ''} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="airdrops">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'airdrops').map((claim) => (
                <ClaimCard key={claim.id} {...claim} title={claim.title || ''} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="lp">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'lp').map((claim) => (
                <ClaimCard key={claim.id} {...claim} title={claim.title || ''} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
}

function ClaimCard({ title, platform, value }: { title: string; platform: string; value: string; }) {
  return (
    <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col">
       <div className="relative h-48 w-full">
            <ThreeDodecahedron />
        </div>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Underlying Protocol: {platform}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Notional Value</span>
          <span className="font-bold text-lg">{value}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          <ArrowRightLeft className="mr-2 h-4 w-4" />
          View & Trade Claim
        </Button>
      </CardFooter>
    </Card>
  )
}
