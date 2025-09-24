import { getAppInfo } from "@/services/apiServices";
import Logo from "./Logo";
import Link from "next/link";
import Image from "next/image";

async function Footer() {
  const appInfo = await getAppInfo();

  return (
    <footer className="bg-gray-100">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex justify-center text-teal-600">
          <Logo imageUrl={appInfo.logo_url} alt={appInfo.name} />
        </div>

        <p className="mx-auto mt-6 max-w-lg text-center leading-relaxed text-gray-500">
          {appInfo.description}
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
          <li>
            <Link
              className="text-gray-700 transition hover:text-gray-700/75"
              href="/about-us"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              className="text-gray-700 transition hover:text-gray-700/75"
              href="/terms-of-use"
            >
              Terms of Use
            </Link>
          </li>

          <li>
            <Link
              className="text-gray-700 transition hover:text-gray-700/75"
              href="/privacy-policy"
            >
              Privacy Policy
            </Link>
          </li>
        </ul>

        <ul className="mt-12 flex justify-center items-center gap-6 md:gap-8">
          {appInfo.social_media.map((item) => (
            <li key={item.url}>
              <Link
                href={item.url}
                rel="noreferrer"
                target="_blank"
                className="text-gray-700 transition hover:text-gray-700/75"
              >
                <span className="sr-only">{item.name}</span>
                <Image
                  style={{ width: "30px", height: "30px" }}
                  src={item.icon_url}
                  alt={item.name}
                  width={30}
                  height={30}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
