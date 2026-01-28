import React from "react";
import Image from "next/image";

type ServiceButtonProps = {
  name: string;
  logoSrc: string;
  onClick?: () => void;
};

const ServicePillButton: React.FC<ServiceButtonProps> = ({
  name,
  logoSrc,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="shrink-0 flex items-center gap-2 md:gap-4 pl-2 md:pl-4 pr-4 md:pr-6 py-2 md:py-3.5 bg-card-gradient rounded-full text-white text-sm font-medium transition"
    >
      <div className="w-12 md:w-15 h-12 md:h-15 rounded-full flex justify-center items-center bg-primitives-white-10">
        <Image
          src={logoSrc}
          alt={name}
          width={44}
          height={44}
          className="w-8 h-8 md:w-11 md:h-11"
        />
      </div>
      <span className="font-inter font-medium text-[16px] md:text-[20px] leading-[135%] text-white">
        {name}
      </span>
    </button>
  );
};

export default ServicePillButton;
