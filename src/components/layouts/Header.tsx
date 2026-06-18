import MainNagivation from "./MainNagivation";
// import { siteConfig } from "@/config/site";
// import MobileNavigation from "./MobileNavigation";

function Header() {
  return (
    <header className="w-full border-b">
      <div className="container flex items-center h-16">
        <MainNagivation />
      </div>
    </header>
  );
}

export default Header;
