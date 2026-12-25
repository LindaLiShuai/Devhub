"use client";
import Image from "next/image";

export default function ExploreBtn() {
  return (
    <button
      type="button"
      id="explore-btn"
      className="mt-7 mx-auto"
      onClick={() => {
        console.log("exploreBtn is clicked");
      }}
    >
      <a href="#events">
        Explore Events
        {/* Next.js 的 public 目录是静态资源根目录，引用时不要把 public 写进 src */}
        <Image
          src="/icons/arrow-down.svg"
          alt="arrow-down"
          width={24}
          height={24}
        />
      </a>
    </button>
  );
}
