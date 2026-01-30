"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import { pages } from "./data";
import { cn } from "@/lib/utils";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <header
      className={cn(
        "w-full max-w-360 px-4 sm:px-14",
        "absolute top-8 sm:top-14 left-1/2 -translate-x-1/2 z-999 transition-all duration-250 ",
      )}
    >
      <div className=" transition-all duration-250 w-full py-2 sm:py-4 px-4 sm:px-8 rounded-[24px] sm:rounded-[32px] flex items-center justify-between lg:flex-row flex-col gap-12 lg:gap-7 bg-card-gradient">
        <div className="flex items-center justify-between lg:w-max w-full ">
          <div className="flex items-center gap-2 sm:gap-4">
            <Image
              src="/logo/backurtime.svg"
              alt="backurtime"
              width={48}
              height={48}
              className="object-contain max-sm:size-8! "
            />
            <h1 className="font-inter font-semibold text-base sm:text-[22px] leading-[135%] sm:leading-[100%] text-white">
              Backurtime
            </h1>
          </div>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="size-6 lg:hidden cursor-pointer"
          >
            <Image
              src={openMenu ? "/images/cross.svg" : "/images/menu-burger.svg"}
              alt="backurtime"
              width={24}
              height={24}
              className="object-contain"
            />
          </button>
        </div>

        <div
          className={cn(
            "flex items-center gap-8 justify-center max-sm:flex-col sm:flex-wrap",
            "transition-all duration-250   transition-discrete",
            openMenu
              ? "flex opacity-100 scale-100"
              : "hidden opacity-0 scale-0 lg:flex lg:opacity-100 lg:scale-100",
          )}
        >
          {pages.map((item, i) => {
            const path = item.path.replace("#", "");

            return (
              <Link
                key={i}
                href={item.path}
                className="font-inter font-normal text-sm sm:text-base leading-[140%] tracking-[1%] text-white"
              >
                {item.name}
              </Link>
            );
          })}
        </div>
        <div
          className={cn(
            "items-center gap-6 max-lg:mb-4",
            "transition-all duration-250   transition-discrete",
            openMenu
              ? "flex opacity-100 scale-100"
              : "hidden opacity-0 scale-0 lg:flex lg:opacity-100 lg:scale-100",
          )}
        >
          <Link
            href="https://backurtimenew.vercel.app/auth/sign-in"
            className="font-cinzel font-bold text-lg leading-[122%] text-white text-shadow-green-sm"
          >
            Sign in
          </Link>

          <Button href="https://backurtimenew.vercel.app/auth/sign-up">
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
