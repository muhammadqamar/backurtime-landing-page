import React from "react";
import Image from "next/image";
import Button from "../Button";

type HowItWorksProps = {
  title?: string;
  text?: string;
  buttontext?: string;
  ImageSrc?: string;
  backgroundImageSrc?: string;
};

const HowItWorks: React.FC<HowItWorksProps> = ({
  title = "",
  text = ``,
  buttontext = "",
  ImageSrc = "",
  backgroundImageSrc = "",
}) => {
  return (
    <div className="w-full relative rounded-[42px]">
      <div className="relative z-10 p-4 sm:py-8 sm:px-14 flex flex-col justify-center gap-4 sm:gap-8 items-center">
        <div className="flex flex-col items-center">
          <h1 className="font-cinzel font-bold text-[20px] sm:text-[32px] leading-[122%] uppercase text-center text-white mb-2 md:mb-4">
            {title}
          </h1>
          <p className="font-normal text-white text-[14px] sm:text-[16px] leading-[140%] tracking-[1%] font-inter text-center">
            {text}
          </p>
          <Button
            href="https://backurtimenew.vercel.app/auth/sign-in"
            className="mt-5"
          >
            {buttontext}
          </Button>
        </div>
        <Image
          src={ImageSrc}
          alt="image"
          width={564}
          height={247}
          className="w-auto h-auto sm:h-52 md:w-auto md:h-61.75"
        />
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

export default HowItWorks;
