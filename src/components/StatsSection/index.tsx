import React from "react";

type Stat = {
  value: string;
  description: string;
};

type StatsSectionProps = {
  stats: Stat[];
};

const StatsSection: React.FC<StatsSectionProps> = ({ stats }) => {
  return (
    <div className="w-full py-6 sm:py-14 md:py-20 lg:py-32 bg-gradient">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center w-full max-w-360 mx-auto px-8 lg:px-22">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="md:w-[210px] flex flex-col justify-start lg:justify-center items-center gap-3 mx-auto"
          >
            <h1 className="font-cinzel font-bold text-[28px] sm:text-[48px] leading-[122%] uppercase text-center bg-[linear-gradient(97.44deg,#90D2F6_5.72%,#00B7C4_38.32%,#00EDDA_84.96%,#C2E8FD_110.09%)] text-transparent bg-clip-text">
              {stat.value}
            </h1>
            <p className="font-inter font-normal text-sm leading-[150%] text-primitives-white-80 text-center">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
