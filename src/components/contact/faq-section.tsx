import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";

const faqs = [
  {
    question: "How quickly will an agent respond?",
    answer:
      "Within one business day, and usually much sooner during regular office hours. Urgent tour requests get a call back the same day.",
  },
  {
    question: "Is there a fee to work with a buyer's agent?",
    answer:
      "In most cases, the seller covers the buyer's agent commission, so there's no direct cost to you at signing. We'll walk through the details before you sign anything.",
  },
  {
    question: "Can I schedule a virtual tour?",
    answer:
      "Yes, most of our agents can walk you through a listing live over video on short notice, which is popular with relocating and out-of-town buyers.",
  },
  {
    question: "Do you help with selling as well as buying?",
    answer:
      "Absolutely. Every agent on our team handles both sides of the transaction, from pricing strategy and staging advice through closing.",
  },
  {
    question: "How do I reach the right agent?",
    answer:
      "Just send a message below. We'll route it to the agent who knows the neighborhood you're interested in.",
  },
];

export function FaqSection() {
  return (
    <Reveal className="border-2 border-foreground bg-card p-6 shadow-brutal-sm sm:p-8">
      <h2 className="font-heading text-2xl font-semibold text-navy">Common Questions</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Answers to what people usually ask before their first message.
      </p>
      <Accordion type="single" collapsible className="mt-4">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="font-heading text-base font-medium text-navy">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Reveal>
  );
}
