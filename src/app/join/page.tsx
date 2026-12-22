import type { Metadata } from "next";
import Image from "next/image";
import LinkArrow from "@/components/LinkArrow";

export const metadata: Metadata = {
  title: "Join us | Highlander Space Program",
  description:
    "Explore HSP’s Potential New Member Projects, apply to join the Highlander Space Program, or connect with us on Discord.",
};

export default function Page() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2">
      <section className="relative isolate min-h-80 overflow-hidden px-5 pt-6 pb-12 text-[clamp(18px,2.3vw,35px)] leading-[1.15] font-bold tracking-[-0.045em] sm:min-h-[47.5vw] sm:px-[2%] sm:pt-[4%] lg:min-h-[31.67vw] lg:pb-5 lg:text-[clamp(18px,1.65vw,30px)]">
        <h1 className="text-[clamp(48px,6.6vw,100px)] leading-none tracking-[-0.065em] uppercase lg:text-[min(5vw,90px)]">
          Join us
        </h1>
        <p className="mt-[5%] max-w-[17em] lg:mt-[3%]">
          Find how to get involved with our Potential New Member Projects!
        </p>
        <a
          href="https://linktr.ee/highlanderspaceprogram"
          className="mt-[11%] block w-fit lg:mt-[6%]"
        >
          More info on Linktree <LinkArrow />
        </a>
        <Image
          src="/images/joinus/Scotty_Norm_stacked.webp"
          width={1280}
          height={1280}
          alt=""
          className="absolute -right-[6%] -bottom-[1%] -z-10 h-auto w-[36%] max-sm:right-[-5%] max-sm:max-w-40"
        />
      </section>
      <div className="relative max-sm:aspect-square">
        <Image
          src="/images/joinus/IMG_1231 (1).webp"
          alt="Three HSP members with their arms around each other on campus."
          fill
          priority
          data-initial-load
          sizes="(max-width: 639px) 100vw, 50vw"
          className="object-cover lg:object-[50%_34%]"
        />
      </div>
      <div className="relative aspect-[13/8]">
        <Image
          src="/images/joinus/_DSC7592.webp"
          alt="An HSP member looking out over the desert launch site."
          fill
          sizes="(max-width: 639px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="relative max-sm:aspect-[4/1]">
        <Image
          src="/images/joinus/oddgrid-4821-16x9 (3).png"
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
