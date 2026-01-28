import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import Heading from "../Heading";

const cards = [
  {
    image: "/images/reward-3.png",
    title: "Cashout",
    subtitle: "Turn your effort into instant value.",
    text: "Withdraw your earnings directly with minimum thresholds starting from €5, payouts are fast and region-friendly.Every mission completed brings you closer to real-world rewards.",
  },
  {
    image: "/images/reward-2.png",
    title: "Time",
    subtitle: "Time is our most precious currency.",
    text: "Earn it by completing useful missions, watching content, or helping others. Each minute you invest becomes a fragment of Time, and Time opens every door.",
  },
  {
    image: "/images/reward-1.png",
    title: "Store",
    subtitle: "Spend your Time on what truly matters to you.",
    text: "Exchange your earned Time for gift cards, subscriptions, or even Spuffy figurines in our magical store.Your choices shape your journey.",
  },
];

const FeatureCards = () => {
  return (
    <div className="relative z-9999 pt-16 pb-0 lg:py-16 overflow-hidden">
      <Heading
        title="Features"
        heading="The Backurtime Experience"
        text="This is your adventure. Here's how you'll progress:"
        className="mb-8 sm:mb-14"
        textclass="!w-full"
        headingclass=""
      />
      <div className="w-full relative z-3">
        <div className="w-full flex gap-7.5 mx-auto items-end justify-center">
          {cards.map((card, i) => (
            <Card key={i} index={i} total={cards.length} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureCards;

const Card = ({
  image,
  title,
  subtitle,
  text,
  index,
  total,
}: {
  image: string;
  title: string;
  subtitle: string;
  text: React.ReactNode;
  index: number;
  total: number;
}) => {
  const centerIndex = Math.floor(total / 2);
  const rotation =
    index < centerIndex
      ? "-rotate-[5deg]"
      : index > centerIndex
      ? "rotate-[5deg]"
      : "rotate-0";
  const marginBottom = index === centerIndex ? "mb-12" : "";
  return (
    <div
      className={cn(
        "w-full max-w-72.75 p-2 h-full md:h-fit rounded-[42px] bg-primitives-white-10 grid grid-cols-1 gap-[7.54px] sm:gap-5 relative overflow-hidden",
        marginBottom,
        rotation
      )}
    >
      <div className="w-full h-40 lg:h-63 rounded-[38px] relative overflow-hidden z-1">
        <Image src={image} alt="backurtime" fill className="object-cover" />
        <div className="absolute top-0 left-0 w-full h-full bg-color-image-gradient-black z-1" />
      </div>
      <div className="w-full px-[7.54px] sm:px-4 sm:pb-1.75 relative z-1 flex flex-col items-center">
        <h4 className="font-cinzel font-bold text-[20px] md:text-[24px] text-center uppercase leading-[122%] tracking-[0%] text-white mb-[2.51px] sm:mb-1">
          {title}
        </h4>
        <span className="font-inter text-center font-bold text-[14px] leading-[140%] md:leading-[150%] tracking-[0%] text-primitives-gray-200">
          {subtitle}
        </span>
        <p className="font-inter text-center font-normal text-[14px] leading-[140%] md:leading-[150%] tracking-[0%] text-primitives-gray-200">
          {text}
        </p>
      </div>

      <div
        className={cn(
          "absolute top-68 left-1/2 -translate-x-1/2 h-35 w-68.75 backdrop-blur-[136.1px] opacity-[0.3] blur-[68px] bg-gold-gradient"
        )}
      />
    </div>
  );
};
