import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Section from "@/components/ui/section";

const faqs = [
    {
        question: "What exactly is a 'DeFi claim'?",
        answer: "A DeFi claim represents a right to a future asset or cash flow on the blockchain. This could be anything from unvested tokens from a team allocation, points from a pre-token protocol, or locked assets in a liquidity pool. IncentiveFi allows you to tokenize these claims and trade them today."
    },
    {
        question: "How is the price of a claim determined?",
        answer: "Prices are determined by the open market on our platform. Sellers can set an asking price, and buyers can place bids. The valuation often reflects a discount to the claim's expected future value, factoring in time, risk, and market sentiment. Our analytics tools provide data to help both parties make informed decisions."
    },
    {
        question: "What are the risks involved in trading claims?",
        answer: "Like any financial market, there are risks. For buyers, the primary risk is that the underlying claim may not materialize or may be worth less than expected. For sellers, they may be selling a claim that ultimately becomes more valuable. Our platform ensures transactional security via smart contracts, but market and protocol-specific risks remain."
    },
    {
        question: "What makes IncentiveFi different from other platforms?",
        answer: "IncentiveFi is laser-focused on creating a dedicated, robust secondary market for the long tail of illiquid DeFi assets. While others may focus on lending or derivatives, we specialize in the tokenization and trading of claims, providing unique infrastructure and valuation tools tailored to this specific asset class."
    },
    {
        question: "What are the fees for using the platform?",
        answer: "We charge a small, transparent fee on each completed trade, which is a percentage of the transaction volume. There are no fees for listing claims, placing bids, or browsing the marketplace. Our goal is to align our success with the success of our users."
    },
     {
        question: "Which blockchains do you support?",
        answer: "We are launching with support for Ethereum mainnet and leading Layer 2 networks like Arbitrum and Optimism. We have a roadmap for expansion to other EVM-compatible chains and beyond, driven by community demand and ecosystem growth."
    }
]

export default function FAQ() {
  return (
    <Section id="faq">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Your Questions, Answered
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                    Here are some of the most common questions we receive. If you don't find your answer here, please reach out to our team.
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
