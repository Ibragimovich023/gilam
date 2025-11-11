import React from "react";

import carpet from "./assets/carpet.png";

const Hero = () => {
  return (
    <div className="bg-[#618C78] text-white">
      <div className="container flex gap-[50px]">
        <div className="w-[524px] ">
          <h2 className="font-bold text-[60px] leading-[1.3] mb-8 pt-[175px]">
            Новая коллекция ковров Venetta
          </h2>
          <button className="bg-[#CB4A4A] py-[13px] px-[38px] rounded-[10px] font-bold text-[18px] leading-[1.4]">
            Смотреть все
          </button>
        </div>
        <div className="flex gap-10 pt-[97px] pb-[99px]">
          <img src={carpet} alt="" />
          <img src={carpet} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
