import React from "react";
import ServicePillButton from "../servicePillButton";
const ServicePillData = [
  {
    name: "HBO Max",
    ImageSrc: "/logo/pill-logo.svg",
  },
  {
    name: "Spotify",
    ImageSrc: "/logo/pill-logo-1.svg",
  },
  {
    name: "Apple Music",
    ImageSrc: "/logo/pill-logo-2.svg",
  },
  {
    name: "Netflix",
    ImageSrc: "/logo/pill-logo-3.svg",
  },
  {
    name: "YouTube",
    ImageSrc: "/logo/pill-logo-4.svg",
  },
  {
    name: "Disney+",
    ImageSrc: "/logo/pill-logo-5.svg",
  },
  {
    name: "Tidal",
    ImageSrc: "/logo/pill-logo-6.svg",
  },
  {
    name: "Peacock",
    ImageSrc: "/logo/pill-logo-7.svg",
  },
  {
    name: "SoundCloud",
    ImageSrc: "/logo/pill-logo-8.svg",
  },
  {
    name: "Vimeo",
    ImageSrc: "/logo/pill-logo-9.svg",
  },
  {
    name: "Paramount+",
    ImageSrc: "/logo/pill-logo-10.svg",
  },
];
const ServicePillSection = () => {
  return (
    <div className="relative pt-16 pb-0 lg:py-16 flex flex-col gap-6 overflow-hidden">
      <div className="w-full justify-center flex gap-4 md:gap-6 scroll-left">
        {[...ServicePillData, ...ServicePillData].map((item, index) => (
          <ServicePillButton
            key={`left-${index}`}
            name={item.name}
            logoSrc={item.ImageSrc}
          />
        ))}
      </div>
      <div className="w-full justify-center flex gap-4 md:gap-6 scroll-right">
        {[...ServicePillData, ...ServicePillData].map((item, index) => (
          <ServicePillButton
            key={`left-${index}`}
            name={item.name}
            logoSrc={item.ImageSrc}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicePillSection;
