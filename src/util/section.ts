import { useRef } from "react";

type SectionRef = React.RefObject<HTMLDivElement | null>;

export interface SectionsRefs {
  ourStory: SectionRef;
  howItWorks: SectionRef;
  community: SectionRef;
  features: SectionRef;
  testimonials: SectionRef;
  faq: SectionRef;
}

export const useSections = () => {
  const ourStory = useRef<HTMLDivElement>(null);
  const howItWorks = useRef<HTMLDivElement>(null);
  const community = useRef<HTMLDivElement>(null);
  const features = useRef<HTMLDivElement>(null);
  const testimonials = useRef<HTMLDivElement>(null);
  const faq = useRef<HTMLDivElement>(null);

  const sections: SectionsRefs = {
    ourStory,
    howItWorks,
    community,
    features,
    testimonials,
    faq,
  };

  const scrollToSection = (section: keyof SectionsRefs) => {
    sections[section]?.current?.scrollIntoView({ behavior: "smooth" });
  };

  return { sections, scrollToSection };
};
