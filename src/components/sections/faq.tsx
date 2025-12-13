import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Section from "@/components/ui/section";

const faqs = [
    {
        question: "What exactly is a 'DeFi claim' and how is it tokenized?",
        answer: "A DeFi claim is a verifiable right to a future asset or cash flow on the blockchain. Examples include unvested tokens, points from pre-TGE protocols, or locked LP positions. Our platform wraps these claims in a standardized ERC-721 or ERC-1155 token, embedding the claim's metadata and settlement conditions directly into the NFT."
    },
    {
        question: "How is the price of a claim determined on IncentiveFi?",
        answer: "Prices are set by the free market via our peer-to-peer order book. Sellers list their claims with an ask price, while buyers can place bids. The market price typically reflects a time-value discount on the claim's expected future value, incorporating factors like vesting duration, perceived protocol risk, and overall market sentiment. Our analytics provide data to help inform this process."
    },
    {
        question: "What are the primary risks when trading DeFi claims?",
        answer: "For buyers, the main risk is that the underlying protocol or asset fails to deliver, making the claim worthless (e.g., a failed airdrop). For sellers, the risk is selling a claim that becomes significantly more valuable than the sale price (opportunity cost). IncentiveFi mitigates transactional risk with secure smart contracts, but underlying market and protocol risks always exist."
    },
    {
        question: "How does IncentiveFi ensure the claims are legitimate?",
        answer: "We are building a verification system that integrates with protocol-native attestation services and on-chain data sources. For a claim to be marked as 'Verified,' the seller must prove ownership via a connected wallet that holds the original position (e.g., staked tokens, original SAFT address). Unverified claims can still be traded but carry higher risk."
    },
    {
        question: "What are the platform fees?",
        answer: "We charge a transparent, tiered fee on the total volume of each successfully executed trade. We do not charge for listing claims, placing bids, or browsing the marketplace. This aligns our revenue model directly with the success and activity of our users. See our Pricing section for detailed fee tiers."
    },
     {
        question: "Which blockchains and wallets are supported?",
        answer: "We are launching with initial support for Ethereum mainnet, Arbitrum, and Blast, with plans to rapidly expand to other EVM chains like Base and Optimism. You can connect and trade using any wallet supported by WalletConnect, including MetaMask, Rabby, and Rainbow."
    }
]

export default function FAQ() {
  return (
    <Section id="faq">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Frequently Asked Questions
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Got questions? We have answers. If you don't find what you're looking for here, feel free to reach out to our team in Discord.
                </p>
            </div>
            <div className="mx-auto max-w-3xl">
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, i) => (
                        <AccordionItem value={`item-${i}`} key={i}>
                            <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-base text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    </Section>
  );
}
