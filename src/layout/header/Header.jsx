import logo from "./assets/Logo.svg";
import Loc from "./assets/Loc1";
import Search from "./assets/Search";
import User1 from "./assets/User1";
import Like1 from "./assets/Like1";
import Cart from "./assets/Cart";

const Header = () => {
  return (
    <div className="container">
      <div className="flex items-center gap-[60px] mt-11.5 pb-[31px]">
        <img src={logo} alt="" className="w-[220px]" />
        <div className="hover:text-[#618c78] ease-in duration-75 cursor-pointer flex gap-2 text-[18px] leading-[100%] items-center">
          <Loc />
          <p>Алматы</p>
        </div>
        <div className="border-b border-gray1 w-[602px] pt-2.5 pb-2.5 flex  items-center ">
          <input
            type="text"
            name=""
            id=""
            placeholder="Поиск по товарам"
            className="w-[578px] outline-0 font-normal text-[18px] leading-none tracking-normal text-gray1"
          />
          <div className="cursor-pointer">
            <Search />
          </div>
        </div>
        <div className=" flex gap-12 cursor-pointer">
          <span className="hover:text-[#618c78]">
            <User1 />
          </span>
          <span className="hover:text-[#618c78]">
            <Like1 />
          </span>
          <span className="hover:text-[#618c78]">
            <Cart />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Header;
