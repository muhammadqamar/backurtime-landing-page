import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

interface propsTypes {
  title?: string;
  heading?: string;
  text?: string;
  className?: string;
}
const Heading = ({ title, heading, text, className }: propsTypes) => {
  return (
    <div
      className={cn(
        className,
        "w-full grid-cols-1 grid place-items-center gap-4",
      )}
    >
      <div className="w-max flex items-center justify-center gap-[18px]">
        <Image
          src="/images/divader-left.svg"
          alt="right"
          width={120}
          height={24}
        />
        <span className="font-inter font-normal text-[20px] leading-[150%] bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text">
          {title}
        </span>
        <Image
          src="/images/divader-right.svg"
          alt="right"
          width={120}
          height={24}
        />
      </div>
      {heading && (
        <h1 className="font-cinzel font-bold text-[48px] leading-[122%] uppercase text-center bg-[linear-gradient(89.99deg,#FFFFFF_41.08%,#8CAABD_99.99%)] text-transparent bg-clip-text">
          {heading}
        </h1>
      )}
      {text && (
        <p className="font-inter font-normal text-base leading-[140%] text-center tracking-[1%] text-white mx-auto w-full sm:w-[470px]">
          {text}
        </p>
      )}
    </div>
  );
};

export default Heading;
