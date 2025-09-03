import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is an AI Financial Agent?",
    answer: "An AI Financial Agent is an autonomous piece of software designed to execute financial strategies on your behalf. It can analyze market data, make decisions based on pre-defined rules and AI models, and interact with DeFi protocols or game economies without manual intervention.",
  },
  {
    question: "What blockchains and protocols does Almanak support?",
    answer: "Almanak is designed to be multi-chain. We currently support major EVM-compatible chains like Ethereum, Polygon, and Avalanche, with integrations for leading DeFi protocols such as Uniswap, Aave, and Compound. We are continuously expanding our support.",
  },
  {
    question: "Is Almanak secure?",
    answer: "Security is our top priority. Our platform allows for extensive backtesting and simulation to identify potential risks before deployment. All agent interactions with smart contracts are managed through audited, non-custodial systems, ensuring you maintain full control of your assets.",
  },
  {
    question: "Do I need to know how to code to use Almanak?",
    answer: "Not necessarily. While our SDK provides maximum flexibility for developers, our user-friendly interface allows non-coders to assemble and configure agents from pre-built components and strategies. Our goal is to make AI-driven finance accessible to everyone.",
  },
  {
    question: "How does the agent-based modeling work?",
    answer: "Our platform simulates a market environment populated by thousands of independent agents (including your own). This allows you to see how your strategy performs not just against historical data, but in a dynamic, competitive ecosystem, providing a much more realistic measure of its potential.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-32">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
