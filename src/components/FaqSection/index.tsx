import { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const content = [
  {
    title: "What are the main currencies on Backurtime?",
    description:
      "Backurtime uses two main currencies: Time, which you earn and use for most rewards like subscriptions and gift cards, and Spores, which are for special items like raffle tickets and Streak Freezes.",
  },
  {
    title: "What are the main currencies on Backurtime?",
    description:
      "Backurtime uses two main currencies: Time, which you earn and use for most rewards like subscriptions and gift cards, and Spores, which are for special items like raffle tickets and Streak Freezes.",
  },
  {
    title: "What are the main currencies on Backurtime?",
    description:
      "Backurtime uses two main currencies: Time, which you earn and use for most rewards like subscriptions and gift cards, and Spores, which are for special items like raffle tickets and Streak Freezes.",
  },
  {
    title: "What are the main currencies on Backurtime?",
    description:
      "Backurtime uses two main currencies: Time, which you earn and use for most rewards like subscriptions and gift cards, and Spores, which are for special items like raffle tickets and Streak Freezes.",
  },
  {
    title: "What are the main currencies on Backurtime?",
    description:
      "Backurtime uses two main currencies: Time, which you earn and use for most rewards like subscriptions and gift cards, and Spores, which are for special items like raffle tickets and Streak Freezes.",
  },
];
type AccType = {
  title: ReactNode;
  description: ReactNode;
}[];

export default function FaqSection() {
  return (
    <Accordion
      type="single"
      collapsible
      className={cn("grid w-full grid-cols-1 gap-4")}
      defaultValue="item-1"
    >
      {content?.map((item, index) => (
        <AccordionItem value={`item-${index}`} key={index}>
          <AccordionTrigger className="text-white">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="flex flex-col text-balance text-primitives-white-80">
            {item.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
