import Image from "next/image";
import Link from "next/link";
import React from "react";
import { pages } from "./data";

const Footer = () => {
  return (
    <footer className="w-full shadow-green-lg bg-primitives-black mt-16 rounded-t-[24px] sm:rounded-t-[48px]">
      <div className=" w-full max-w-360 mx-auto sm:px-9 xl:px-22 sm:pt-14 sm:pb-7 p-4 grid grid-cols-1 gap-8 sm:gap-12">
        <div className="w-full flex items-start lg:items-center justify-between gap-8 max-sm:flex-col">
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <Image
              src="/logo/backurtime.svg"
              alt="backurtime"
              width={48}
              height={48}
              className="object-contain max-sm:size-8!"
            />
            <h1 className="font-inter font-semibold text-base sm:text-[22px] leading-[135%] sm:leading-[100%] text-white">
              Backurtime
            </h1>
          </div>
          <div className="grid grid-cols-2 sm:flex items-center gap-y-6 gap-x-12 sm:gap-x-11 lg:gap-11  flex-wrap">
            {pages.map((item, i) => (
              <Link
                key={i}
                href={item.path}
                className="font-inter font-normal text-sm sm:text-base leading-[140%] tracking-[1%] text-primitives-white-80"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="w-full h-px bg-card-stroke-gradients opacity-20" />
        <div className="w-full flex items-start sm:items-center justify-start sm:justify-between gap-8 max-sm:flex-col-reverse">
          <p className="font-inter font-normal text-sm leading-[150%] text-primitives-white-80">
            © 2025 Backurtime | All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <Link
              href={""}
              className="size-9.5 shrink-0 rounded-full border border-primitives-gray-300 grid place-items-center"
            >
              <Image
                src="/logo/instagram.svg"
                alt="instagram"
                width={20}
                height={20}
                className="object-contain mix-blend-luminosity"
              />
            </Link>
            <Link
              href={""}
              className="size-9.5 shrink-0 rounded-full border border-primitives-gray-300 grid place-items-center"
            >
              <Image
                src="/logo/facebook.svg"
                alt="facebook"
                width={20}
                height={20}
                className="object-contain mix-blend-luminosity"
              />
            </Link>
            <Link
              href={""}
              className="size-9.5 shrink-0 rounded-full border border-primitives-gray-300 grid place-items-center"
            >
              <Image
                src="/logo/youtube.svg"
                alt="youtube"
                width={20}
                height={20}
                className="object-contain mix-blend-luminosity"
              />
            </Link>
            <Link
              href={""}
              className="size-9.5 shrink-0 rounded-full border border-primitives-gray-300 grid place-items-center"
            >
              <Image
                src="/logo/twitter.svg"
                alt="twitter"
                width={20}
                height={20}
                className="object-contain  mix-blend-luminosity"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
