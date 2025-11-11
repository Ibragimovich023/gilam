import Like1 from "../../layout/header/assets/Like1";
import carpet from "../../pages/home/hero/assets/carpet.png";
import Star from "./assets/Star";

const Card = () => {
  return (
    <div>
      <div className="w-[290px] bg-gray-50 rounded-[10px] shadow-xl">
        <div className="flex items-center justify-between pt-5 pb-5">
          <span className="w-[114px] bg-[#618C78] text-center">
            <p className="text-white">Новинка</p>
          </span>
          <span className="w-6 text-[#7e7e7e] mr-5">
            <Like1 />
          </span>
        </div>
        <div className="my-5 flex justify-center">
          <img
            src={carpet}
            alt="Aster Q893A LVIZON"
            className="w-[236px] h-auto mb-5"
          />
        </div>
        <div className="pl-5 text-[#1D1D1D] mb-2">
          <h3 className="w-[175px] text-[18px]  mb-2">
            Aster Q893A LVIZON LVIZON
          </h3>
          <p className="mb-2 text-[14px] leading-[1.4]">Размер: 60x100</p>
          <p className=" text-[14px] leading-[1.4]">Производитель: Казахстан</p>
          <div className="flex gap-2 items-center mb-4.5">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
            <p className="text-[14px] leading-[1.4]  text-[#7e7e7e]">
              0 отзывов
            </p>
          </div>
          <div className="flex gap-[15px] pb-[21px]">
            <div className="w-[81px] text-[14px] text-[#7e7e7e] mb-2">
              <p>Цена</p>
              <strong className="text-[#1D1D1D]">160.000 T</strong>
            </div>
            <div className="w-[129px] ">
              <div className="mb-2 text-[14px]  text-[#7e7e7e]">
                <p>В рассрочку</p>
                <div className="flex gap-1">
                  <strong className="bg-[#618C78] px-[7px] text-white">
                    13.333 T
                  </strong>

                  <p>х 12 мес</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
