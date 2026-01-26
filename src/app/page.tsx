import FaqSection from "../components/FaqSection";
import Heading from "../components/Heading";
import HeroSection from "../components/HeroSection";
import RewardSection from "../components/RewardSection";

export default function Home() {
  return (
    <main className="w-full  pt-8 ">
      <div className="w-full max-w-360 mx-auto px-8">
        <HeroSection />
        <RewardSection />
      </div>
      <div className="w-full py-[128px] bg-gradient">
        <div className="w-full max-w-360 mx-auto px-22">
          <div className="w-[210px] flex flex-col justify-center items-center gap-3">
            <h1 className="font-cinzel font-bold text-[48px] leading-[122%] uppercase text-center bg-[linear-gradient(97.44deg,#90D2F6_5.72%,#00B7C4_38.32%,#00EDDA_84.96%,#C2E8FD_110.09%)] text-transparent bg-clip-text">
              500k
            </h1>
            <p className="font-inter font-normal text-sm leading-[150%] text-primitives-white-80 text-center">
              Smart users who share better to earn more
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-360 mx-auto px-8">
        <Heading
          title="Subscriptions"
          heading="Save time by Sharing Subscriptions"
          text="Suscribtion owners or co-subscribers, everyone wins. Share Time, save money, and earn monthly bonuses."
          className="mb-11"
        />
      </div>
      {/*  */}
      <div className="w-full max-w-360 mx-auto px-8">
        <Heading
          title="FAQ"
          heading="Frequently Asked Questions"
          text="We've compiled a list of commonly asked questions to provide you with quick and informative answers."
          className="mb-11"
        />
        <FaqSection />
      </div>
    </main>
  );
}
