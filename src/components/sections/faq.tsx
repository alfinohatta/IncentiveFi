import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Section from "@/components/ui/section";

const faqs = [
    {
        question: "What is IncentiveFi?",
        answer: "IncentiveFi is a decentralized marketplace that allows users to trade, liquidate, and claim value from their DeFi positions. It creates a secondary market for assets that are typically illiquid, such as staking rewards, airdrop allocations, and liquidity provider positions."
    },
    {
        question: "How does the claims marketplace work?",
        answer: "Sellers can tokenize their future or locked DeFi claims and list them on our marketplace. Buyers can then purchase these tokenized claims, often at a discount, providing immediate liquidity to the seller and a potential future profit for the buyer."
    },
    {
        question: "What types of DeFi claims can be traded?",
        answer: "Our platform supports a wide variety of claims, including but not limited to: vested tokens from a seed round, future airdrop allocations, locked staking rewards, and yield-bearing positions from various DeFi protocols."
    },
    {
        question: "Is IncentiveFi secure?",
        answer: "Security is our top priority. All trades are executed via audited smart contracts, eliminating counterparty risk. We work with leading security firms to ensure the integrity of our platform and the safety of user funds."
    },
    {
        question: "What are the fees for using the platform?",
        answer: "IncentiveFi charges a small percentage fee on each successful trade. The exact fee structure is transparent and can be found in our official documentation. There are no fees for listing or browsing claims."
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
                    Find answers to common questions about our platform and services.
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
