import Image from "next/image";
import Button from "../Button";

const HeroSection = () => {
  return (
    <div className="w-full min-h-141 rounded-[24px] sm:rounded-[48px] relative shadow-black-25-inset px-4 sm:px-6 pt-20 pb-27.5 sm:pb-31.5 sm:pt-38">
      <div className="relative z-1 w-full max-w-[975.95px] grid grid-cols-1 place-items-center mx-auto">
        <h1 className="font-cinzel font-bold text-[32px] md:text-[50px] lg:text-[60px] text-center lading-[122%] text-white text-shadow-green-fade m-0!">
          Earn gifts, Prizes and Cash by Completing Missions
        </h1>
        <p className="w-full sm:w-140.75  text-center font-inter font-normal text-[14px] sm:text-base leading-[140%] tracking-[1%] text-white mt-2 sm:mt-4 mb-6 sm:mb-8">
          At Backurtime, your time is more valuable than your money. Test apps,
          share subscriptions, compete, and earn real rewards!
        </p>
        <Button href="https://backurtimenew.vercel.app/auth/sign-in">
          Start Now
        </Button>
      </div>

      <Image
        src="/images/hero-bg.svg"
        alt="bg image"
        fill
        className="object-cover rounded-[24px] sm:rounded-[48px] max-lg:hidden"
      />
      <Image
        src="/images/mobile-hero-bg.png"
        alt="bg image"
        fill
        className="object-cover object-top rounded-[24px] sm:rounded-[48px] lg:hidden"
      />

      <Image
        src="/images/hero-left.png"
        alt="bg image"
        fill
        className="object-contain rounded-[48px] object-left max-lg:hidden"
      />
      <Image
        src="/images/hero-right.png"
        alt="bg image"
        fill
        className="object-contain rounded-[48px] object-right max-lg:hidden"
      />

      <Image
        src={"/images/star.png"}
        alt="backurtime"
        width={45}
        height={45}
        className="object-contain absolute bottom-[175px] right-[180px]"
      />
    </div>
  );
};

export default HeroSection;
