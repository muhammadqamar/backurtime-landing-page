import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const cards = [
  {
    image: "/images/reward-3.png",
    name: "Treasure Hunt",
  },
  {
    image: "/images/reward-2.png",
    name: "Realm of Rewards",
  },
  {
    image: "/images/reward-1.png",
    name: "Mystic Quest",
  },
];

const RewardSection = () => {
  return (
    <div className="w-full relative -mt-8 lg:-mt-24 z-3 mb-8.25 md:mb-0">
      <div className="w-full max-w-272.5 grid  grid-cols-3 gap-2.5 md:gap-7 lg:gap-14.5 mx-auto items-end place-items-center">
        {cards.map((card, i) => (
          <Card {...card} key={i} gold={i % 2 == 0 ? false : true} />
        ))}
      </div>
      <Image
        src={"/images/star.png"}
        alt="backurtime"
        width={57}
        height={57}
        className="w-7.5 md:w-14.25 object-contain absolute -top-14 lg:top-27.75 left-0 lg:left-11"
      />
      <Image
        src={"/images/red-hart.png"}
        alt="backurtime"
        width={88}
        height={85}
        className="w-11.75 h-11.75 md:w-22 md:h-21.25 object-contain drop-shadow-white-10 absolute -top-12 lg:-top-3.5 right-0 lg:right-52.25 z-2"
      />
    </div>
  );
};

export default RewardSection;

const Card = ({
  image,
  name,
  gold,
}: {
  image: string;
  name: string;
  gold?: boolean;
}) => {
  return (
    <div
      className={cn(
        "w-full p-[2.51px] md:p-2 h-full lg:h-fit rounded-4xl md:rounded-[42px] bg-primitives-white-10 grid grid-cols-1 gap-[7.54px] md:gap-3 relative overflow-hidden",
        gold ? "lg:mb-12" : ""
      )}
    >
      <div className="w-full h-[62.8px] lg:h-56.5 rounded-[17.59px] md:rounded-[38px] relative overflow-hidden z-1 ">
        <div className="flex items-center justify-end gap-1.5 relative z-2 p-1.5 md:p-4.5">
          <div className="size-8 rounded-full bg-primitives-black-50 flex items-center justify-center">
            <Image
              src={"/logo/apple.svg"}
              alt="apple"
              width={16}
              height={16}
              className="object-contain w-[7.54px] h-[7.54px] md:w-4 md:h-4"
            />
          </div>
          <div className="size-8 rounded-full bg-primitives-black-50 flex items-center justify-center">
            <Image
              src={"/logo/note.svg"}
              alt="note"
              width={16}
              height={16}
              className="object-contain  w-[7.54px] h-[7.54px] md:w-4 md:h-4"
            />
          </div>
          <div className="py-1.5 px-2  rounded-full bg-primitives-black-50 gap-1 flex items-center justify-center">
            <Image
              src={"/logo/clock.svg"}
              alt="clock"
              width={16}
              height={16}
              className="object-contain  w-[7.54px] h-[7.54px] md:w-4 md:h-4"
            />
            <span className="font-inter font-normal text-[7.54px] md:text-base leading-[140%] tracking-[1%] text-white">
              20s
            </span>
          </div>
        </div>
        <Image src={image} alt="backurtime" fill className="object-cover" />
        <div className="absolute top-0 left-0 w-full h-full bg-color-image-gradient-black z-1" />
      </div>
      <div className="w-full md:pt-2 px-[7.54px] md:px-4 pb-[11.4px] md:pb-3 relative z-1">
        <h4 className="font-cinzel font-bold text-[7.54px] md:text-[20px] uppercase leading-[120%] tracking-[1%] text-white mb-[2.51px] md:mb-2">
          {name}
        </h4>
        <span className="font-inter font-normal text-[7.54px] md:text-base leading-[140%] tracking-[1%] text-primitives-gray-200">
          Reward
        </span>
        <div className="flex items-center gap-4 mt-[5.02px] md:mt-3">
          <div className="flex items-center gap-2">
            <Image
              src={"/images/small-badge-gold.svg"}
              alt="backurtime"
              width={40}
              height={40}
              className="object-contain w-[14.66px] h-[14.66px] md:w-10 md:h-10"
            />
            <span className="font-cinzel font-bold text-[8.79px] md:text-base leading-[120%] text-white">
              125
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src={"/images/small-badge-silver.svg"}
              alt="backurtime"
              width={40}
              height={40}
              className="object-contain w-[15.07px] h-[15.07px] md:w-10 md:h-10"
            />
            <span className="font-cinzel font-bold text-[8.79px] md:text-base leading-[120%] text-white">
              12
            </span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "absolute top-42.25 left-1/2 -translate-x-1/2 h-34.25 w-69 backdrop-blur-[136.1px] opacity-[0.3] blur-[68px]",
          gold ? "bg-gold-gradient" : "bg-green-gradient-02"
        )}
      />
    </div>
  );
};
