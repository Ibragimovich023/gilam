import React from "react";
import Hero from "./hero/Hero";
import CardWrapper from "../../layout/CardWrapper";

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="container pt-[99px] pb-[29px] flex gap-8 items-center">
        <h2 className="font-bold text-[40px] leading-[1.3]">Новинки</h2>
        <div>
          <p className="text-[18px] leading-[1.4] text-[#648E7A] border-b mt-2 cursor-pointer">
            Все новинки
          </p>
        </div>
      </div>
      <CardWrapper />
      <div className="container pt-[99px] pb-[29px] flex gap-8 items-center">
        <h2 className="font-bold text-[40px] leading-[1.3]">Скидки</h2>
        <div>
          <p className="text-[18px] leading-[1.4] text-[#648E7A] border-b mt-2 cursor-pointer">
            Все скидки
          </p>
        </div>
      </div>
      <CardWrapper />
    </div>
  );
};

export default Home;
