import React from "react";
import Image from "next/image";
import Button from "../Button";

type EarnRewardProps = {
  title?: string;
  text?: string;
  subtext?: string;
  buttontext?: string;
  characterImageSrc?: string;
  backgroundImageSrc?: string;
};

const EarnReward: React.FC<EarnRewardProps> = ({
  title = "Impact Together",
  text = `Your time doesn't just earn you personal rewards — it can also make a difference. With Backurtime, you can use your earned Time and Spores to vote on community-chosen causes and initiatives. We believe that collective effort can create real-world impact, and every moment you spend helps us get closer to our shared goals.`,
  subtext = "Our community has donated over € 125,000 to various causes, proving that every moment counts.",
  buttontext = "Join Now",
  characterImageSrc = "/images/clan-6.png",
  backgroundImageSrc = "/images/rewards-banner.png",
}) => {
  return (
    <div className="w-full relative min-h-111.25 rounded-[32px] shadow-white-02-inset sm:rounded-[48px] grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-12 xl:gap-24 mt-8.25 sm:mt-0 lg:mb-16">
      <div className="relative z-10 px-4 md:pr-0 pt-6 w-full md:pl-12 lg:pl-14 md:pt-14 lg:py-16 flex flex-col justify-center gap-5 sm:gap-7">
        <div className="w-full flex flex-col gap-3.5 max-w-[523px]">
          <h1 className="font-cinzel font-bold text-[28px] md:text-[36px] lg:text-[48px] leading-[122%] uppercase text-left bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text">
            {title}
          </h1>
          <p className="font-normal text-primitives-white-80 text-[14px] md:text-[16px] leading-[140%] tracking-[1%] font-inter">
            {text}
          </p>
          <p className="font-semibold text-primitives-white-80 text-[14px] md:text-[16px] leading-[140%] tracking-[1%] font-inter">
            {subtext}
          </p>
        </div>
        <Button href="https://backurtimenew.vercel.app/auth/sign-up">
          {buttontext}
        </Button>
      </div>
      <div className="relative flex items-center lg:items-end justify-center lg:justify-end rounded-[48px]  lg:mr-12 px-4 md:px-0 xl:mr-14">
        <Image
          src={characterImageSrc}
          alt="character"
          width={644}
          height={395}
          className="w-auto object-contain drop-shadow-green-01"
        />
      </div>
      <Image
        src={backgroundImageSrc}
        alt="background"
        fill
        className="object-cover rounded-[48px] -z-1"
      />
    </div>
  );
};

export default EarnReward;
