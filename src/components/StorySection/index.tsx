import React from "react";
import Image from "next/image";

type StorySectionProps = {
  title?: string;
  storytag?: string;
  subtitle?: string;
  text?: string;
  characterImageSrc?: string;
  backgroundImageSrc?: string;
};

const StorySection: React.FC<StorySectionProps> = ({
  title = "The Papino's Tale",
  storytag = "Our Story",
  subtitle = "Greetings, traveler",
  text = ``,
  characterImageSrc = "/images/character-image.png",
  backgroundImageSrc = "/images/story-banner-bg.svg",
}) => {
  return (
    <div className="w-full relative min-h-[376px] rounded-[48px] shadow-black-01-inset grid grid-cols-1 md:grid-cols-2 mt-8.25 sm:mt-0 lg:mb-16">
      <div className="relative z-10 p-4 md:pl-12 lg:pl-14 md:py-9 lg:py-12 flex flex-col justify-center gap-6">
        <div className="bg-transparent relative flex items-center border border-transparent rounded-[24px] py-2 px-4 w-max">
          <span className="font-inter text-white leading-[150%]! font-normal text-[14px]">
            {storytag}
          </span>
          <div
            className="absolute top-0 left-0 w-full h-full border-18 border-transparent"
            style={{
              borderImage: "url(/images/tag-border.png) 35 round",
            }}
          />
        </div>

        <h1 className="font-cinzel font-bold text-[28px] md:text-[36px] lg:text-[48px] leading-[122%] uppercase text-left bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text">
          {title}
        </h1>
        <div className="flex flex-col gap-4">
          <h3 className="font-normal text-primitives-white-80 text-[16px] md:text-[24px] leading-[122%] tracking-[0%] font-inter italic">
            {subtitle}
          </h3>
          <p className="float-left md:float-none font-normal text-primitives-white-80 text-[14px] md:text-[16px] leading-[140%] tracking-[1%] font-inter">
            <span className="text-white">I am Papino, a Spuffy,</span> and a
            keeper of moments. I&apos;ve watched as your world&apos;s precious
            resource your time slips away. We built Backurtime to bring balance,
            allowing you to reclaim your moments and transform them into
            valuable rewards
          </p>
        </div>
      </div>

      <Image
        src={characterImageSrc}
        alt="character"
        width={344}
        height={382}
        className="relative md:absolute object-contain  drop-shadow-green-01 z-10 ml-auto right-0 sm:right-10 lg:right-[90.95px] -bottom-[43.95px]"
      />
      <Image
        src={backgroundImageSrc}
        alt="background"
        fill
        className="object-cover rounded-[48px] z-0"
      />
    </div>
  );
};

export default StorySection;
