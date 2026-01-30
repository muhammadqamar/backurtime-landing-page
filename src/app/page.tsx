import Image from "next/image";
import FaqSection from "../components/FaqSection";
import Heading from "../components/Heading";
import HeroSection from "../components/HeroSection";
import RewardSection from "../components/RewardSection";
import StatsSection from "../components/StatsSection";
import StorySection from "../components/StorySection";
import SubscriptionSection from "../components/SubscriptionSection";
import HowItWorks from "../components/HowItWorks";
import EarnReward from "../components/EarnReward";
import ServicePillButton from "../components/servicePillButton";
import FeatureCards from "../components/FeatureCards";
import TimeKeepers from "../components/TimeKeepers";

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

const HowitworksData = [
  {
    title: "Complete Offers",
    text: "Complete a wide variety of simple tasks and partner offers to earn Time and Spores, our valuable in-app currencies.",
    buttontext: "Start now",
    ImageSrc: "/images/clan-1.png",
    backgroundImageSrc: "/images/works-card-1.svg",
  },
  {
    title: "Join Clan",
    text: "Join your kin, contribute to a shared pool, and compete as a team in the annual War for exclusive clan rewards.",
    buttontext: "Start now",
    ImageSrc: "/images/clan-2.png",
    backgroundImageSrc: "/images/works-card-4.svg",
  },
  {
    title: "Raffles",
    text: "Use your Time for a chance to win exclusive, high-value prizes in our weekly raffles and sweepstakes.",
    buttontext: "Start now",
    ImageSrc: "/images/clan-4.png",
    backgroundImageSrc: "/images/works-card-3.svg",
  },
  {
    title: "Complete Missions",
    text: "Take on daily and long-term quests to earn bonus rewards and unlock special achievements.",
    buttontext: "Start now",
    ImageSrc: "/images/clan-3.png",
    backgroundImageSrc: "/images/works-card-2.svg",
  },
];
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
export default function Home() {
  return (
    <main className="w-full  pt-8 ">
      <div className="w-full max-w-360 mx-auto px-4 lg:px-8">
        <HeroSection />
        <RewardSection />
      </div>
      {/*  */}
      <StatsSection />
      {/* Story Section */}
      <div className="w-full max-w-360 mx-auto px-4 lg:px-8">
        <StorySection />
      </div>
      <div
        className="relative bg-no-repeat bg-center bg-cover"
        // style={{ backgroundImage: "url('/images/blue-star.png')" }}
      >
        <div className="absolute inset-0 bg-gradient pointer-events-none" />
        {/* Subscription Section */}
        <div className="relative z-9999 w-full max-w-360 mx-auto px-4 lg:px-8 pt-16">
          <Heading
            title="Subscriptions"
            heading="Save time by Sharing Subscriptions"
            text="Suscribtion owners or co-subscribers, everyone wins. Share Time, save money, and earn monthly bonuses."
            className="mb-11"
            textclass="!w-full"
            headingclass="md:w-[600px]"
          />
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 lg:mt-14 lg:mb-16">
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
        {/* Service Pill Section */}
        <div className="relative pt-16 pb-0 lg:py-16 flex flex-col gap-6 overflow-hidden">
          <div className="w-full justify-center flex gap-4 md:gap-6">
            {ServicePillData.map((item, index) => (
              <ServicePillButton
                key={index}
                name={item.name}
                logoSrc={item.ImageSrc}
              />
            ))}
          </div>
          <div className="w-full justify-center flex gap-4 md:gap-6">
            {ServicePillData.map((item, index) => (
              <ServicePillButton
                key={index}
                name={item.name}
                logoSrc={item.ImageSrc}
              />
            ))}
          </div>
        </div>
        {/*  */}
        <FeatureCards />
      </div>
      {/* How it Works */}
      <div className="w-full max-w-360 mx-auto px-4 lg:px-8 pt-16 mb-16">
        <Heading
          title="How it works?"
          heading="The Path to Rewards"
          text="This is your adventure. Here's how you'll progress:"
          className="mb-8 sm:mb-14"
          textclass="!w-full"
          headingclass="md:w-full"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {HowitworksData.map((item, index) => (
            <HowItWorks
              key={index}
              title={item.title}
              text={item.text}
              buttontext={item.buttontext}
              ImageSrc={item.ImageSrc}
              backgroundImageSrc={item.backgroundImageSrc}
            />
          ))}
        </div>
      </div>
      {/* Earn Rewards */}
      <div className="w-full max-w-360 mx-auto px-4 lg:px-8 lg:pt-16">
        <Heading
          title="Earn Rewards"
          className="mb-8 sm:mb-14"
          textclass="!w-full"
          headingclass="md:w-full"
        />
        <EarnReward />
      </div>
      {/*  */}
      <div
        className="relative bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: "url('/images/bg-image-gradient.png')" }}
      >
        <div
          className="relative bg-no-repeat bg-center bg-cover"
          // style={{ backgroundImage: "url('/images/blue-star.png')" }}
        >
          <div className="pt-16">
            <div className="absolute inset-0 bg-gradient-2 pointer-events-none" />
            <div className="w-full max-w-360 mx-auto px-4 lg:px-8 pb-16 relative">
              <Heading
                title="FAQ"
                heading="Frequently Asked Questions"
                text="We've compiled a list of commonly asked questions to provide you with quick and informative answers."
                className="mb-11"
              />
              <FaqSection />
            </div>

            {/*  */}
            <div className="w-full max-w-360 mx-auto px-4 lg:pt-16 lg:px-8">
              <TimeKeepers />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
