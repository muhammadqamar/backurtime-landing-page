import Image from "next/image";
import FaqSection from "../components/FaqSection";
import Heading from "../components/Heading";
import HeroSection from "../components/HeroSection";
import RewardSection from "../components/RewardSection";
import StatsSection from "../components/StatsSection";
import StorySection from "../components/StorySection";
import SubscriptionSection from "../components/SubscriptionSection";

const StatsData = [
  { value: "500k", description: "Smart users who share better to earn more" },
  { value: "€ 5,000", description: "Value of the biggest prize won" },
  {
    value: "2,3M+",
    description: "Total Time saved by the Backurtime community",
  },
  {
    value: "27m 12s",
    description: "Average time until user makes first cashout",
  },
];
const SubscriptionData = [
  {
    subtitle: "For Owners",
    title: "Offer your subscriptions",
    text: "Share the seats you don’t use and let them work for you. Help the community save, and you’ll earn monthly rewards in return.",
    ImageSrc: "/images/goldbadge.png",
    backgroundImageSrc: "/images/works-card-4.svg",
  },
  {
    subtitle: "For Co-subscribers",
    title: "Join a subscription",
    text: "Join a subscription and make your Time go further. Enjoy premium services for less, earn monthly rewards, and take part in a community where sharing creates real value.",
    ImageSrc: "/images/green-badge.png",
    backgroundImageSrc: "/images/works-card-1.svg",
  },
];
export default function Home() {
  return (
    <main className="w-full  pt-8 ">
      <div className="w-full max-w-360 mx-auto px-8">
        <HeroSection />
        <RewardSection />
      </div>
      <StatsSection stats={StatsData} />
      {/*  */}
      <div className="px-8">
        <StorySection />
      </div>
      {/*  */}
      <div className="w-full max-w-360 mx-auto px-8 pt-16">
        <Heading
          title="Subscriptions"
          heading="Save time by Sharing Subscriptions"
          text="Suscribtion owners or co-subscribers, everyone wins. Share Time, save money, and earn monthly bonuses."
          className="mb-11"
          textclass="!w-full"
          headingclass="md:w-[600px]"
        />

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 mb-8 lg:mt-14 lg:mb-16">
          {SubscriptionData.map((item, index) => (
            <SubscriptionSection
              key={index}
              subtitle={item.subtitle}
              title={item.title}
              text={item.text}
              ImageSrc={item.ImageSrc}
              backgroundImageSrc={item.backgroundImageSrc}
            />
          ))}
        </div>
      </div>
      {/*  */}
      <div className="w-full max-w-360 mx-auto px-8 pb-16">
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
