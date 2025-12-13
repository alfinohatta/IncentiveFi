import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Section from "@/components/ui/section";

const faqs = [
    {
        question: "What specific on-chain data constitutes a 'DeFi claim' on your platform?",
        answer: "A DeFi claim represents a cryptographically verifiable, future-dated right to a digital asset. This can be anything from unvested employee tokens governed by a smart contract (e.g., a Sablier stream), staked assets earning points in a pre-TGE protocol (like EigenLayer), or even the principal token from a yield-stripping protocol like Pendle. We wrap these claims as standardized, composable NFTs (ERC-721 or ERC-1155), embedding the claim's specific parameters, maturity dates, and settlement logic directly into the token's metadata."
    },
    {
        question: "How does price discovery work beyond a simple order book?",
        answer: "While our core is a peer-to-peer central limit order book (CLOB), we're not just a matching engine. Prices are a function of time-value discount, implied volatility of the underlying asset, and protocol-specific risks (e.g., smart contract risk, oracle risk). We provide proprietary on-chain analytics to help traders model these factors. For larger, less liquid claims, we also support request-for-quote (RFQ) systems and sealed-bid English auctions to facilitate price discovery."
    },
    {
        question: "What are the specific counterparty and smart contract risks involved?",
        answer: "When you buy a claim, your primary risk is protocol failure—the underlying project fails to deliver on its promise (e.g., an airdrop is cancelled or a token goes to zero). For sellers, it's opportunity cost. Our role is to eliminate transactional risk. All trades are settled atomically via our audited, non-custodial smart contracts. We utilize formal verification methods and partner with top-tier security firms to ensure the integrity of our settlement layer."
    },
    {
        question: "How does IncentiveFi verify the authenticity and ownership of a listed claim?",
        answer: "We are developing a multi-layered verification engine. 'Protocol-Verified' claims are those where we have a direct integration with the source protocol, allowing us to attest to the claim's existence on-chain. 'Owner-Verified' claims require the seller to sign a message from the wallet that holds the underlying asset or vesting contract. Unverified claims can be traded at the user's own risk, but are clearly labeled and carry a higher perceived risk profile."
    },
    {
        question: "Can you provide a detailed breakdown of the fee structure?",
        answer: "Our fees are purely success-based, charged as a percentage of the total trade value upon execution. We do not charge for listing, cancelling orders, or placing bids. The fee is structured on a volume-based tier system, rewarding our most active users with lower rates. For institutional clients and block trades, we offer bespoke fee arrangements and access to an over-the-counter (OTC) trading desk. See our Pricing section for the specific fee tiers."
    },
     {
        question: "Which blockchains are you deploying on and what's your cross-chain strategy?",
        answer: "Our initial deployment is on Ethereum mainnet and key Layer 2s like Arbitrum and Blast, where DeFi activity is highest. Our architecture is chain-agnostic, and we plan a rapid expansion to other EVM-compatible chains like Base and Optimism. Our long-term vision includes leveraging cross-chain messaging protocols (like CCIP or Hyperlane) to enable the trading of claims across disparate blockchain ecosystems from a single interface."
    }
]

export default function FAQ() {
  return (
    <Section id="faq">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Technical & Economic Queries
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    We believe in full transparency. Here are answers to common questions about our protocol mechanics, risk models, and fee structures. If your question is not here, our Discord is open for deeper discussions.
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
