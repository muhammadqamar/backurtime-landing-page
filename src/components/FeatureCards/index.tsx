"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Heading from "../Heading";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const cards = [
  {
    image: "/images/reward-2.png",
    title: "Drawing",
    subtitle: "Exchange your Spores for powerful rewards. ",
    text: "Use them to enter drawings, where rare items, Spuffy, or surprises await.\nThe more Spores you earn, the greater your chances.",
  },
  {
    image: "/images/feature-image-1.png",
    title: "Cashout",
    subtitle: "Turn your effort into instant value.",
    text: "Withdraw your earnings directly with minimum thresholds starting from €5, payouts are fast and region-friendly.\nEvery mission completed brings you closer to real-world rewards.",
  },
  {
    image: "/images/feature-image-3.png",
    title: "Time",
    subtitle: "Time is our most precious currency.",
    text: "Earn it by completing useful missions, watching content, or helping others. Each minute you invest becomes a fragment of Time, and Time opens every door.",
  },
  {
    image: "/images/feature-image-4.png",
    title: "Store",
    subtitle: "Spend your Time on what truly matters to you.",
    text: "Exchange your earned Time for gift cards, subscriptions, or even Spuffy figurines in our magical store.\nYour choices shape your journey.",
  },
  {
    image: "/images/feature-image-5.png",
    title: "Spores",
    subtitle: "Spores are rare - and lucky.",
    text: "Earned through activity, loyalty or surprise gifts, Spores unlock access to exclusive drawings and legendary rewards.\nUse them wisely... or take a chance.",
  },
];

const FeatureCards = () => {
  const [activeSlide, setActiveSlide] = useState(2); // Start with middle card

  // Navigation handlers
  const movePrev = () => setActiveSlide((prev) => Math.max(0, prev - 1));
  const moveNext = () =>
    setActiveSlide((prev) => Math.min(cards.length - 1, prev + 1));

  return (
    <div className="relative z-[9999] pt-16 pb-32 lg:py-16 overflow-hidden  text-white">
      <Heading
        title="Features"
        heading="The Backurtime Experience"
        text="This is your adventure. Here's how you'll progress:"
        className="mb-8 sm:mb-14"
        textclass="!w-full"
      />

      <div className="relative w-full max-w-7xl mx-auto h-[700px] flex items-center justify-center">
        {/* The Slider Track */}
        <div className="relative w-full flex items-center justify-center">
          {cards.map((card, i) => {
            const distance = i - activeSlide;
            const absDistance = Math.abs(distance);

            // --- YOUR CUSTOM FORMULAS ---
            // 0 -> 40 -> 100 -> 180...
            const marginTopValue =
              20 * Math.pow(absDistance, 2) + 20 * absDistance;

            // 0 -> 5 -> 15 -> 30...
            const rotationAmount =
              2.5 * Math.pow(absDistance, 2) + 2.5 * absDistance;
            const finalRotation =
              distance < 0 ? rotationAmount * -1 : rotationAmount;

            // Horizontal spread (Adjust 280 to make cards tighter or wider)
            const horizontalShift = distance * 280;

            return (
              <div
                key={i}
                onClick={() => setActiveSlide(i)}
                className={cn(
                  "absolute transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                  "cursor-pointer select-none",
                )}
                style={{
                  transform: `translateX(${horizontalShift}px) rotate(${finalRotation}deg) scale(${1 - absDistance * 0.05})`,
                  marginTop: `${marginTopValue}px`,
                  zIndex: 100 - absDistance,
                  opacity: absDistance > 3 ? 0 : absDistance > 2 ? 0.4 : 1,
                  filter: `blur(${absDistance * 1.5}px)`,
                }}
              >
                <Card {...card} />
              </div>
            );
          })}
        </div>

        {/* Custom Navigation Controls */}
        <div className="absolute bottom-4 flex gap-8 z-[200]">
          <button
            onClick={movePrev}
            disabled={activeSlide === 0}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 transition-all"
          >
            ←
          </button>
          <button
            onClick={moveNext}
            disabled={activeSlide === cards.length - 1}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 transition-all"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

// --- SUBSIDIARY CARD COMPONENT ---
const Card = ({
  image,
  title,
  subtitle,
  text,
}: {
  image: string;
  title: string;
  subtitle: string;
  text: string;
}) => {
  return (
    <div className="w-[300px] p-2 rounded-[42px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl origin-bottom transition-shadow hover:shadow-gold-500/20">
      <div className="w-full h-60 rounded-[38px] relative overflow-hidden mb-4">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
      </div>

      <div className="px-4 pb-6 flex flex-col items-center text-center">
        <h4 className="font-cinzel font-bold text-2xl text-white uppercase mb-2">
          {title}
        </h4>
        <span className="font-inter font-bold text-sm text-gray-400 mb-3 leading-tight">
          {subtitle}
        </span>
        <p className="font-inter text-xs text-gray-400 leading-relaxed opacity-80">
          {text}
        </p>
      </div>
    </div>
  );
};

export default FeatureCards;
