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
  text = `I am Papino, a Spuffy, and a keeper of moments. I've watched as your
  world's precious resource your time slips away. We built Backurtime
  to bring balance, allowing you to reclaim your moments and transform
  them into valuable rewards`,
  characterImageSrc = "/images/character-image.png",
  backgroundImageSrc = "/images/story-banner-bg.svg",
}) => {
  return (
    <div className="w-full relative min-h-[376px] rounded-[48px] shadow-black-01-inset grid grid-cols-1 md:grid-cols-2 mt-8.25 sm:mt-0 lg:mb-16">
      <div className="relative z-10 p-4 md:pl-12 lg:pl-14 md:py-9 lg:py-12 flex flex-col justify-center gap-6">
        <div className="flex w-max items-center justify-center border border-transparent rounded-[24px] bg-[linear-gradient(90deg,#C2E8FD_-0.05%,#67E0AC_31.2%,#138B57_75.92%,#C2E8FD_100.02%)]">
          <div className="bg-[#18242b] flex items-center border border-transparent rounded-[24px] py-2 px-4">
            <span className="font-inter text-white leading-[150%]! font-normal text-[14px]">
              {storytag}
            </span>
          </div>
        </div>

        <h1 className="font-cinzel font-bold text-[28px] md:text-[36px] lg:text-[48px] leading-[122%] uppercase text-left bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text">
          {title}
        </h1>
        <div className="flex flex-col gap-4">
          <h3 className="font-normal text-white text-[16px] md:text-[24px] leading-[122%] tracking-[0%] font-inter italic">
            {subtitle}
          </h3>
          <p className="float-left md:float-none font-normal text-white text-[14px] md:text-[16px] leading-[140%] tracking-[1%] font-inter">
            {text}
          </p>
        </div>
      </div>

      <Image
        src={characterImageSrc}
        alt="character"
        width={357}
        height={40}
        className=" relative md:absolute object-contain drop-shadow-green-01 z-10 ml-auto right-0 sm:right-10 lg:right-22.5 -bottom-5.25"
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
