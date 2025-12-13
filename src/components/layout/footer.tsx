import { Facebook, Twitter, Linkedin } from "lucide-react";
import Logo from "@/components/logo";
import Link from "next/link";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Marketplace", href: "#marketplace" },
  { name: "Pricing", href: "#pricing" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              The premier marketplace for DeFi claims, connecting you with a secondary market for DeFi assets.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="font-semibold">Quick Links</h3>
                <ul className="mt-4 space-y-2">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Company</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#careers" className="text-sm text-muted-foreground hover:text-foreground">Careers</Link></li>
                  <li><Link href="#events" className="text-sm text-muted-foreground hover:text-foreground">Events</Link></li>
                  <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
                  <li><Link href="/designer-tool" className="text-sm text-muted-foreground hover:text-foreground">Designer Tool</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Legal</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
                  <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} IncentiveFi. All rights reserved.</p>
          <p className="mt-2 text-xs">This website is for informational purposes only and does not constitute an offer to sell, a solicitation to buy, or a recommendation for any security, nor does it constitute an offer to provide investment-advisory or other services by IncentiveFi.</p>
        </div>
      </div>
    </footer>
  );
}
