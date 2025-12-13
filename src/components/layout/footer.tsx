import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";
import Logo from "@/components/logo";
import Link from "next/link";
import { Separator } from "../ui/separator";

const footerNav = [
    {
      title: "Product",
      links: [
        { name: "Marketplace", href: "#marketplace" },
        { name: "Pricing", href: "#pricing" },
        { name: "Features", href: "#services" },
        { name: "Integrations", href: "#partners" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "#about" },
        { name: "Careers", href: "#careers" },
        { name: "Events", href: "#events" },
        { name: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "FAQ", href: "#faq" },
        { name: "Blog", href: "#" },
        { name: "API Documentation", href: "#" },
        { name: "Support", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Cookie Policy", href: "#" },
      ],
    },
];

const socialLinks = [
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "Youtube", href: "#", icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-background to-secondary/20 border-t">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16">
          <div className="md:col-span-4 lg:col-span-3 space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              The premier marketplace for DeFi claims, connecting you with a secondary market for DeFi assets.
            </p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {footerNav.map((section) => (
                <div key={section.title}>
                  <h3 className="font-semibold tracking-wide text-foreground">{section.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline underline-offset-4">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Separator className="my-12 bg-border/50" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground order-2 md:order-1">
                &copy; {new Date().getFullYear()} IncentiveFi. All rights reserved.
            </p>
            <div className="flex space-x-4 order-1 md:order-2">
              {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} className="text-muted-foreground transition-colors hover:text-primary">
                  <social.icon size={20} />
                  <span className="sr-only">{social.name}</span>
                </Link>
              ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
