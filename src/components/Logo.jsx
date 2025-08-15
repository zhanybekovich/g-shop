import Image from "next/image";
import React from "react";

function Logo({ imageUrl, alt }) {
  return (
    <div className="max-w-[120px]">
      <Image
        src={imageUrl}
        alt={alt}
        width={100}
        height={100}
        className="w-full h-auto"
        priority
      />
    </div>
  );
}

export default Logo;
