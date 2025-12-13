import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRightLeft } from "lucide-react";

const claims = [
  { id: 1, title: "Protocol X Seed Tokens (12-mo vest)", platform: "Protocol X", value: "1,500 USDC", imageId: "marketplace-1", type: "staking" },
  { id: 2, title: "ZkSync Airdrop Allocation (Tier 2)", platform: "ZkSync", value: "Est. 800 USDC", imageId: "marketplace-2", type: "airdrops" },
  { id: 3, title: "USDC/ETH LP on Velodrome", platform: "Velodrome", value: "3,250 USDC", imageId: "marketplace-3", type: "lp" },
  { id: 4, title: "EigenLayer Restaked ETH Rewards", platform: "EigenLayer", value: "Est. 650 USDC", imageId: "marketplace-4", type: "staking" },
  { id: 5, title: "LayerZero Airdrop Allocation", platform: "LayerZero", value: "Est. 2,100 USDC", imageId: "marketplace-5", type: "airdrops" },
  { id: 6, title: "GMX GLP Position with 2x Leverage", platform: "GMX", value: "4,500 USDC", imageId: "marketplace-6", type: "lp" },
]

export default function Marketplace() {
  return (
    <Section id="marketplace" className="bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Live Claims Marketplace
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Browse active listings for tokenized DeFi claims. Find immediate liquidity for your positions or discover discounted future assets.
            </p>
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="all">All Claims</TabsTrigger>
            <TabsTrigger value="staking">Vesting & Staking</TabsTrigger>
            <TabsTrigger value="airdrops">Airdrops</TabsTrigger>
            <TabsTrigger value="lp">LP Positions</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.map((claim) => (
                <ClaimCard key={claim.id} {...claim} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="staking">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'staking').map((claim) => (
                <ClaimCard key={claim.id} {...claim} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="airdrops">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'airdrops').map((claim) => (
                <ClaimCard key={claim.id} {...claim} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="lp">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'lp').map((claim) => (
                <ClaimCard key={claim.id} {...claim} />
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
      <div className="h-48 w-full object-cover bg-muted flex items-center justify-center">
        <div className="text-muted-foreground"></div>
      </div>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Platform: {platform}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Current Market Value</span>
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
