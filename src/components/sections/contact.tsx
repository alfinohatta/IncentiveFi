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
                Let's Connect
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Whether you're a protocol founder exploring liquidity options, a trader with feedback, or a developer curious about our stack, our team is ready to chat.
            </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-3">
                    <Mail className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Partnerships & Integrations</h3>
                    <p className="text-muted-foreground">For protocols, DAOs, and VCs looking to integrate or build on top of our infrastructure.</p>
                    <a href="mailto:partners@incentivefi.com" className="text-primary hover:underline">partners@incentivefi.com</a>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-3">
                    <Phone className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold">General & Community Support</h3>
                    <p className="text-muted-foreground">For general inquiries and community support, join our Discord server.</p>
                    <a href="#" className="text-primary hover:underline">Join our Discord</a>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-3">
                    <MapPin className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Headquarters</h3>
                    <p className="text-muted-foreground">123 Innovation Drive, Crypto Valley, 89701, Distributed</p>
                </div>
            </div>
          </div>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Send a Direct Message</CardTitle>
              <CardDescription>Your message will be routed to the appropriate team member.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name or Pseudonym</Label>
                  <Input id="name" placeholder="e.g. Jane Doe or 0xdegen.eth" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Your Email or Telegram</Label>
                  <Input id="email" type="email" placeholder="jane@example.com or @janedoe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="I'd like to learn more about how your smart contracts handle claim disputes..." rows={5} />
                </div>
                <Button type="submit" className="w-full">Submit Inquiry</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}
