import Image from "next/image";
import Link from "next/link";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] bg-navy">
      <Image
        src="/images/home-hero.jpg"
        alt="Luxury residential property"
        fill
        className="object-cover object-[65%_top] lg:object-[center_30%] brightness-110 contrast-125 saturate-125"
        preload
      />
      <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/50 to-transparent lg:bg-linear-to-r lg:from-5% lg:via-navy/80 lg:via-30% lg:to-65%" />
      <div className="relative z-10 min-h-[85vh] flex flex-col justify-center items-start px-6 md:px-16 lg:px-24 text-ivory">
        <span className="text-gold text-sm uppercase tracking-widest mb-4">
          UAE Mortgage Solutions
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light uppercase leading-tight max-w-xl">
          Your Dream Home. Our Expertise.
        </h1>

        <p className="mt-6 max-w-md text-lg">
          Discover tailored mortgage solutions with expert guidance for your
          future in the UAE.
        </p>

        <Link
          href="/products"
          className="mt-8 bg-gold text-ivory px-8 py-4 font-medium rounded-lg"
        >
          Explore Mortgages →
        </Link>
      </div>
    </section>
  );
};
