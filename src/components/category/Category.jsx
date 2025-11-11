import { NavLink } from "react-router-dom";

const Category = () => {
  return (
    <div className="bg-[#f9f9f9]">
      <div className="container font-normal text-[18px] leading-none tracking-normal flex gap-24 py-7.5">
        <NavLink to={"/"}>Ковры</NavLink>
        <NavLink to={"/"}>Коврики</NavLink>
        <NavLink to={"/"}>Для ванной</NavLink>
        <NavLink to={"/"}>Дорожки</NavLink>
        <NavLink to={"/"}>Особенные ковры</NavLink>
        <NavLink to={"/"}>Центр поддержки</NavLink>
        <NavLink to={"/"}>Контакты</NavLink>
      </div>
    </div>
  );
};

export default Category;
