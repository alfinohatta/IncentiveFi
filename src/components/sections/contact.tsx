import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Section from "@/components/ui/section";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <Section id="contact">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Engage With Our Core Team
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Whether you're a protocol founder architecting a token economy, a sophisticated trader with feature requests, or a security researcher, our team is accessible and ready to engage.
            </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-3">
                    <Mail className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Protocol & Strategic Partnerships</h3>
                    <p className="text-muted-foreground">For DAOs, venture funds, and protocols seeking to integrate our claim tokenization standard or provide liquidity solutions for their ecosystem.</p>
                    <a href="mailto:partners@incentivefi.com" className="text-primary hover:underline">partners@incentivefi.com</a>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-3">
                    <Phone className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Community & Technical Support</h3>
                    <p className="text-muted-foreground">For technical questions, trading support, and to join the ongoing conversation about on-chain liquidity, our Discord is the primary hub.</p>
                    <a href="#" className="text-primary hover:underline">Join our Discord Server</a>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-3">
                    <MapPin className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Global Headquarters</h3>
                    <p className="text-muted-foreground">123 Innovation Drive, Crypto Valley, 89701, Distributed Network</p>
                </div>
            </div>
          </div>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Send a Secure Message</CardTitle>
              <CardDescription>Your inquiry will be routed directly to the relevant core contributor. We appreciate detailed and specific queries.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name or ENS</Label>
                  <Input id="name" placeholder="e.g. Satoshi Nakamoto or satoshi.eth" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Your Email or Telegram Handle</Label>
                  <Input id="email" type="email" placeholder="satoshi@gmx.com or @satoshi" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="I have a proposal regarding the integration of your claims market with our protocol's ve-tokenomics..." rows={5} />
                </div>
                <Button type="submit" className="w-full">Submit Securely</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}
