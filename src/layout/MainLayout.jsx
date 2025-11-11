import { Outlet } from "react-router-dom";
import Header from "./header/Header";
import Category from "../components/category/Category";

const MainLayout = () => {
  return (
    <>
      <div>
        <Header />
        <Category />
        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default MainLayout;
