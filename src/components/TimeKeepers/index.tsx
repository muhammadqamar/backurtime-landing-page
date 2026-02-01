"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Testimonial = {
  name: string;
  date: string;
  text: string;
  rating: number;
  avatar: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Sarah L.",
    date: "12 April, 2025",
    text: "I used to spend hours scrolling mindlessly. Now, I'm earning rewards for my time. Backurtime completely changed how I think about my daily habits.",
    rating: 5,
    avatar: "/images/reward-1.png",
  },
  {
    name: "Alex D.",
    date: "12 April, 2025",
    text: "Joining a clan made the experience so much better. We motivate each other and it feels great to be part of something bigger.",
    rating: 5,
    avatar: "/images/reward-2.png",
  },
  {
    name: "Sarah L.",
    date: "12 April, 2025",
    text: "Backurtime helped me build mindful habits and feel rewarded for my time.",
    rating: 5,
    avatar: "/images/reward-3.png",
  },
  {
    name: "Alex D.",
    date: "12 April, 2025",
    text: "Joining a clan made the experience so much better. We motivate each other and it feels great to be part of something bigger.",
    rating: 5,
    avatar: "/images/reward-2.png",
  },
  {
    name: "Alex D.",
    date: "12 April, 2025",
    text: "Joining a clan made the experience so much better. We motivate each other and it feels great to be part of something bigger.",
    rating: 5,
    avatar: "/images/reward-2.png",
  },
];

const Card = ({ item }: { item: Testimonial }) => (
  <div className="min-w-82.5 lg:min-w-0 rounded-[30px] border border-bg-card-stroke-gradients pt-12 px-6 pb-6 flex flex-col gap-5 bg-white/5">
    <div className="flex items-center gap-4">
      <Image
        src={item.avatar}
        alt={item.name}
        width={50}
        height={50}
        className="w-12.5 h-12.5 rounded-full border-[3px] border-gradient shrink-0"
      />
      <div className="flex flex-col gap-1">
        <p className="bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text text-[16px] md:text-[20px] leading-[135%] font-inter font-medium">
          {item.name}
        </p>
        <p className="text-primitives-white-06 text-[14px] leading-[150%] font-normal font-inter">
          {item.date}
        </p>
      </div>
    </div>

    <p className="text-primitives-white-06 text-[14px] leading-[150%] font-normal font-inter">
      {item.text}
    </p>

    <div className="flex gap-1.5">
      {Array.from({ length: item.rating }).map((_, i) => (
        <Image
          key={i}
          src="/images/gold-star-rating.svg"
          alt="rating"
          width={16}
          height={16}
        />
      ))}
    </div>
  </div>
);

const TimeKeepers = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="w-full relative rounded-[32px] md:rounded-[48px] grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 bg-primitives-white-10 overflow-hidden backdrop-blur-[10px]"
    >
      {/* LEFT CONTENT */}
      <div className="px-4 md:pl-14 md:pr-14 lg:pr-0 pt-6 md:pt-16 pb-0 lg:py-16 flex flex-col items-start justify-center sm:gap-6 lg:max-w-127.5">
        <h2
          className={`mb-2 sm:mb-0 font-cinzel font-bold text-[28px] md:text-[36px] xl:text-[48px] leading-[122%] text-left uppercase bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: inView ? "0.2s" : "0s" }}
        >
          Hear From Our Timekeepers
        </h2>

        <p
          className={`mb-4 sm:mb-0 font-inter text-primitives-white-80 text-[14px] md:text-[16px] leading-[140%] tracking-[1%] lg:max-w-100 transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: inView ? "0.4s" : "0s" }}
        >
          Don’t just take our word for it. Hear from real users who’ve taken
          back their time and found new purpose in their daily moments.
        </p>

        <div
          className={`flex items-start flex-col gap-2 sm:gap-4 transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: inView ? "0.6s" : "0s" }}
        >
          <span className="text-primitives-white-06 text-[14px] md:text-[16px] leading-[140%] font-semibold font-inter tracking-[1%]">
            5K+ people joined
          </span>

          <div className="flex items-center ml-2.5">
            {testimonials.slice(0, 5).map((item, i) => (
              <Image
                key={i}
                src={item.avatar}
                alt="user"
                width={50}
                height={50}
                className="-ml-4 w-12.5 h-12.5 rounded-full border-[3px] border-gradient"
              />
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT CARDS */}
      <div
        className={`relative h-150.75 lg:h-160.75 overflow-hidden lg:pr-14 lg:max-w-171 xl:max-w-full w-full transition-all duration-1000 ease-out ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
        style={{ transitionDelay: inView ? "0.8s" : "0s" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 h-full pb-4 lg:pb-0">
          {/* Column 1 */}
          <div className={`scroll-wrapper slow ${inView ? "play" : ""}`}>
            {[...testimonials, ...testimonials].map((item, i) => (
              <Card key={`l-${i}`} item={item} />
            ))}
          </div>

          {/* Column 2 */}
          <div className={`scroll-wrapper fast ${inView ? "play" : ""}`}>
            {[...testimonials, ...testimonials].map((item, i) => (
              <Card key={`r-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .scroll-wrapper {
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation-play-state: paused;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          perspective: 1000px;
          will-change: transform;
        }

        .scroll-wrapper.play {
          animation-play-state: running;
        }

        /* Bottom to Top Movement */
        @keyframes scrollUp {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }

        .slow {
          animation: scrollUp 26s linear infinite;
        }
        .fast {
          animation: scrollUp 16s linear infinite;
        }

        @media (max-width: 1023px) {
          .scroll-wrapper {
            flex-direction: row;
            gap: 16px;
          }
          .slow {
            animation: scrollLeftMobile 16s linear infinite;
          }
          .fast {
            animation: scrollLeftMobile 10s linear infinite;
          }
          .scroll-wrapper > * {
            flex: 0 0 60%;
          }

          @keyframes scrollLeftMobile {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
        }
      `}</style>
    </div>
  );
};

export default TimeKeepers;
