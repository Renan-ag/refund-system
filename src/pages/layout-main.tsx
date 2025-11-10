import { Outlet } from "react-router-dom";
import MainNavbar from "../components/main-navbar";
import MainContent from "../components/main-content";

export default function LayoutMain() {
  return (
    <>
      <MainNavbar />
      <MainContent>
        <Outlet />
      </MainContent>
    </>
  );
}
