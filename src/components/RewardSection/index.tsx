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
    <div className="w-full relative -mt-24 z-3">
      <div className="w-full max-w-272.5 grid grid-cols-3 gap-14.5 mx-auto items-end ">
        {cards.map((card, i) => (
          <Card {...card} key={i} gold={i % 2 == 0 ? false : true} />
        ))}
      </div>
      <Image
        src={"/images/star.png"}
        alt="backurtime"
        width={57}
        height={57}
        className="object-contain absolute top-[111px] left-11"
      />
      <Image
        src={"/images/red-hart.png"}
        alt="backurtime"
        width={88}
        height={85}
        className="object-contain drop-shadow-white-10 absolute -top-3.5 right-[209px] z-2"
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
        "w-full p-2 h-fit rounded-[42px] bg-primitives-white-10 grid grid-cols-1 gap-3 relative overflow-hidden ",
        gold ? "mb-12" : "",
      )}
    >
      <div className="w-full h-56.5 rounded-[38px] relative overflow-hidden z-1 ">
        <div className="flex items-center justify-end gap-1.5 relative z-2 p-[18px]">
          <div className="size-8 rounded-full bg-primitives-black-50 flex items-center justify-center">
            <Image
              src={"/logo/apple.svg"}
              alt="apple"
              width={16}
              height={16}
              className="object-contain"
            />
          </div>
          <div className="size-8 rounded-full bg-primitives-black-50 flex items-center justify-center">
            <Image
              src={"/logo/note.svg"}
              alt="note"
              width={16}
              height={16}
              className="object-contain"
            />
          </div>
          <div className="py-1.5 px-2  rounded-full bg-primitives-black-50 gap-1 flex items-center justify-center">
            <Image
              src={"/logo/clock.svg"}
              alt="clock"
              width={16}
              height={16}
              className="object-contain"
            />
            <span className="font-inter font-normal text-base leading-[140%] tracking-[1%] text-white">
              20s
            </span>
          </div>
        </div>
        <Image src={image} alt="backurtime" fill className="object-cover" />
        <div className="absolute top-0 left-0 w-full h-full bg-color-image-gradient-black z-1" />
      </div>
      <div className="w-full pt-2 px-4 pb-3 relative z-1">
        <h4 className="font-cinzel font-bold text-[20px] uppercase leading-[120%] tracking-[1%] text-white mb-2">
          {name}
        </h4>
        <span className="font-inter font-normal text-base leading-[140%] tracking-[1%] text-primitives-gray-200">
          Reward
        </span>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-2">
            <Image
              src={"/images/small-badge-gold.svg"}
              alt="backurtime"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="font-cinzel font-bold text-base leading-[120%] text-white">
              125
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src={"/images/small-badge-silver.svg"}
              alt="backurtime"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="font-cinzel font-bold text-base leading-[120%] text-white">
              25
            </span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "absolute top-42.25 left-1/2 -translate-x-1/2 h-34.25 w-69 backdrop-blur-[136.1px] opacity-[0.3] blur-[68px]",
          gold ? "bg-gold-gradient" : "bg-green-gradient-02",
        )}
      />
    </div>
  );
};
