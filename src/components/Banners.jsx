import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";

function Banners({ banners }) {
  return (
    <Carousel className="w-full max-w-[95%] mx-auto">
      <CarouselContent>
        {banners.map((banner) => (
          <CarouselItem key={banner.id}>
            <Link
              href={banner.url}
              target="_blank"
              className="block h-[450px] w-full relative"
            >
              <Image
                src={banner.image_url}
                alt={banner.title}
                fill
                className="object-cover object-center"
                priority
              />
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

export default Banners;
