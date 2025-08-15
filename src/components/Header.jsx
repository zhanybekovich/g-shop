import { getAppConfigs, getAppInfo } from "@/services/apiServices";
import Navbar from "./Navbar";

async function Header() {
  const appInfo = await getAppInfo();

  return (
    <header className="bg-white py-4 shadow-sm">
      <div className="container mx-auto">
        <Navbar appInfo={appInfo} />
      </div>
    </header>
  );
}

export default Header;
