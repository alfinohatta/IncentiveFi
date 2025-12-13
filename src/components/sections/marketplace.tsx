import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Section from "@/components/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { placeholderImages } from "@/lib/placeholder-images";
import { ArrowRightLeft } from "lucide-react";
import Image from "next/image";

const claims = [
  { id: 1, title: "Vested Seed Tokens", platform: "Protocol X", value: "1,500 USDC", imageId: "marketplace-1", type: "staking" },
  { id: 2, title: "Airdrop Allocation", platform: "NewChain", value: "Est. 800 USDC", imageId: "marketplace-2", type: "airdrops" },
  { id: 3, title: "LP Position", platform: "StableSwap", value: "3,250 USDC", imageId: "marketplace-3", type: "lp" },
  { id: 4, title: "Staking Rewards", platform: "LiquidStake", value: "650 USDC", imageId: "marketplace-4", type: "staking" },
  { id: 5, title: "Governance Tokens", platform: "DAO Central", value: "2,100 USDC", imageId: "marketplace-5", type: "airdrops" },
  { id: 6, title: "Yield Farming Claim", platform: "FarmFinance", value: "4,500 USDC", imageId: "marketplace-6", type: "lp" },
]

export default function Marketplace() {
  const getImage = (id: string) => placeholderImages.find(img => img.id === id);

  return (
    <Section id="marketplace" className="bg-secondary/50">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Claims Marketplace
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Discover, trade, and liquidate DeFi claims in our vibrant secondary market.
            </p>
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="staking">Staking</TabsTrigger>
            <TabsTrigger value="airdrops">Airdrops</TabsTrigger>
            <TabsTrigger value="lp">LP Positions</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.map((claim) => (
                <ClaimCard key={claim.id} {...claim} image={getImage(claim.imageId)} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="staking">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'staking').map((claim) => (
                <ClaimCard key={claim.id} {...claim} image={getImage(claim.imageId)} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="airdrops">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'airdrops').map((claim) => (
                <ClaimCard key={claim.id} {...claim} image={getImage(claim.imageId)} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="lp">
             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {claims.filter(c => c.type === 'lp').map((claim) => (
                <ClaimCard key={claim.id} {...claim} image={getImage(claim.imageId)} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
}

function ClaimCard({ title, platform, value, image }: { title: string; platform: string; value: string; image: any }) {
  return (
    <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      {image && 
        <Image
          src={image.imageUrl}
          alt={image.description}
          width={400}
          height={250}
          className="h-48 w-full object-cover"
          data-ai-hint={image.imageHint}
        />
      }
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{platform}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Value</span>
          <span className="font-bold text-lg">{value}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          <ArrowRightLeft className="mr-2 h-4 w-4" />
          Trade Claim
        </Button>
      </CardFooter>
    </Card>
  )
}
