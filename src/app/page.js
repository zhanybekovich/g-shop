import Banners from "@/components/Banners";
import Banner from "@/components/Banners";
import { Button } from "@/components/ui/button";
import { getBanners } from "@/services/apiServices";

export default async function Home() {
  const banners = await getBanners();
  const { homepage_top, homepage_bottom } = banners;
  return (
    <>
      <section className="hidden md:block container py-11">
        <Banners banners={homepage_top} />
      </section>
    </>
  );
}
