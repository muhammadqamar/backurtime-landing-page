"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Heading from "../Heading";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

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
  const centerIndex = Math.floor(cards.length / 2);
  const [activeSlide, setActiveSlide] = useState<number>(centerIndex);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragThreshold: number = 50; // Minimum drag distance to trigger slide change
  const wheelTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Navigation handlers
  const movePrev = () => setActiveSlide((prev) => Math.max(0, prev - 1));
  const moveNext = () =>
    setActiveSlide((prev) => Math.min(cards.length - 1, prev + 1));

  // Mouse drag support for desktop
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      dragStartXRef.current = e.clientX;
      e.preventDefault();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;

      const dragDistance = dragStartXRef.current - e.clientX;

      // Optional: Add visual feedback during drag
      if (Math.abs(dragDistance) > 10) {
        container.style.cursor = "grabbing";
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;

      const dragEndX = e.clientX;
      const dragDistance = dragStartXRef.current - dragEndX;

      // Reset cursor
      container.style.cursor = "";

      if (Math.abs(dragDistance) > dragThreshold) {
        if (dragDistance > 0) {
          moveNext();
        } else {
          movePrev();
        }
      }

      isDraggingRef.current = false;
    };

    // Handle mouse leaving the container while dragging
    const handleMouseLeave = () => {
      if (isDraggingRef.current) {
        container.style.cursor = "";
        isDraggingRef.current = false;
      }
    };

    // Cast handlers to EventListener for addEventListener
    container.addEventListener("mousedown", handleMouseDown as EventListener);
    container.addEventListener("mousemove", handleMouseMove as EventListener);
    container.addEventListener("mouseup", handleMouseUp as EventListener);
    container.addEventListener("mouseleave", handleMouseLeave);

    // Cleanup
    return () => {
      container.removeEventListener(
        "mousedown",
        handleMouseDown as EventListener,
      );
      container.removeEventListener(
        "mousemove",
        handleMouseMove as EventListener,
      );
      container.removeEventListener("mouseup", handleMouseUp as EventListener);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [moveNext, movePrev, dragThreshold]);

  // Combined touch support (works with both touch and mouse on touch devices)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let touchStartX = 0;
    let touchStartY = 0;
    let isTouchDragging = false;
    const SWIPE_THRESHOLD = 50;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isTouchDragging = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouchDragging) return;
      e.preventDefault(); // Prevent scrolling while dragging
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isTouchDragging) return;

      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;

      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      // Only consider horizontal swipes (more horizontal than vertical)
      if (
        Math.abs(diffX) > Math.abs(diffY) &&
        Math.abs(diffX) > SWIPE_THRESHOLD
      ) {
        if (diffX > 0) {
          // Swipe left = move next
          moveNext();
        } else {
          // Swipe right = move prev
          movePrev();
        }
      }

      isTouchDragging = false;
    };

    // Add touch events with proper casting
    container.addEventListener(
      "touchstart",
      handleTouchStart as EventListener,
      {
        passive: true,
      },
    );
    container.addEventListener("touchmove", handleTouchMove as EventListener, {
      passive: false,
    });
    container.addEventListener("touchend", handleTouchEnd as EventListener);

    // Cleanup
    return () => {
      container.removeEventListener(
        "touchstart",
        handleTouchStart as EventListener,
      );
      container.removeEventListener(
        "touchmove",
        handleTouchMove as EventListener,
      );
      container.removeEventListener(
        "touchend",
        handleTouchEnd as EventListener,
      );
    };
  }, [moveNext, movePrev]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (wheelTimeoutRef.current) {
        clearTimeout(wheelTimeoutRef.current);
      }
    };
  }, []);
  return (
    <div
      ref={containerRef}
      className="relative z-[9999] pt-16 pb-0 lg:py-16 text-white select-none"
      style={{ userSelect: "none" }}
    >
      <Heading
        title="Features"
        heading="The Backurtime Experience"
        text="This is your adventure. Here's how you'll progress:"
        className="mb-8 sm:mb-14"
        textclass="!w-full"
      />

      <div
        className="relative w-full max-w-7xl mx-auto h-[384px] sm:h-[554px] flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {cards.map((card, i) => {
          const distance = i - activeSlide;
          const absDistance = Math.abs(distance);

          const verticalShift =
            20 * Math.pow(absDistance, 2) + 20 * absDistance;
          const rotation = distance < 0 ? -5 * absDistance : 5 * absDistance;
          const horizontalShift = distance * 330;
          const zShift = -100 * absDistance;
          const scale = 1;
          const opacity = 1;

          return (
            <div
              key={i}
              onClick={() => setActiveSlide(i)}
              className={cn(
                "absolute cursor-pointer select-none",
                "transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
              )}
              style={{
                transform: `
                  translate3d(${horizontalShift}px, ${verticalShift}px, ${zShift}px)
                  rotate(${rotation}deg)
                  scale(${scale})
                `,
                opacity,
                zIndex: 100 - absDistance,
                willChange: "transform",
                // Prevent text selection during drag
                WebkitUserSelect: "none",
                MozUserSelect: "none",
                msUserSelect: "none",
              }}
            >
              <Card {...card} />
            </div>
          );
        })}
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
  text: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "w-72.75 p-2 h-full md:h-fit rounded-[42px] bg-primitives-white-10 grid grid-cols-1 gap-[7.54px] sm:gap-5 relative overflow-hidden",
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
        <p className="font-inter text-center whitespace-break-spaces font-normal text-[14px] leading-[140%] md:leading-[150%] tracking-[0%] text-primitives-gray-200">
          {text}
        </p>
      </div>

      <div
        className={cn(
          "absolute top-68 left-1/2 -z-1 -translate-x-1/2 h-35 w-68.75 backdrop-blur-[136.1px] opacity-[0.3] blur-[68px] bg-gold-gradient",
        )}
      />
    </div>
  );
};

export default FeatureCards;
