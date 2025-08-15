import { getAppConfigs, getAppInfo } from "@/services/apiServices";
import Navbar from "./Navbar";

async function Header() {
  const appInfo = await getAppInfo();

  return (
    <header className="bg-white py-4 shadow-sm">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <Navbar appInfo={appInfo} />
      </div>
    </header>
  );
}

export default Header;
