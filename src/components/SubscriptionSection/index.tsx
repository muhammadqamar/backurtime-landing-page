import React from "react";
import Image from "next/image";

type SubscriptionSectionProps = {
  title?: string;
  subtitle?: string;
  text?: string;
  ImageSrc?: string;
  backgroundImageSrc?: string;
};

const SubscriptionSection: React.FC<SubscriptionSectionProps> = ({
  title = "",
  subtitle = "",
  text = ``,
  ImageSrc = "",
  backgroundImageSrc = "",
}) => {
  return (
    <div className="w-full relative rounded-[42px]">
      <div className="relative z-10 p-4 sm:p-8 flex flex-col justify-center gap-4 sm:gap-8 items-center">
        <Image
          src={ImageSrc}
          alt="image"
          width={100}
          height={100}
          className=""
        />
        <div className="flex flex-col">
          <h3 className="font-normal text-white text-[14px] sm:text-[16px] leading-[140%] tracking-[1%] font-inter text-center">
            {subtitle}
          </h3>
          <h1 className="font-cinzel font-bold text-[20px] sm:text-[32px] leading-[122%] uppercase text-center text-white mt-3 mb-2 md:mb-4">
            {title}
          </h1>
          <p className="font-normal text-white text-[14px] sm:text-[16px] leading-[140%] tracking-[1%] font-inter text-center">
            {text}
          </p>
        </div>
      </div>
      <Image
        src={backgroundImageSrc}
        alt="background"
        fill
        className="object-cover rounded-[42px] z-0"
      />
    </div>
  );
};

export default SubscriptionSection;
