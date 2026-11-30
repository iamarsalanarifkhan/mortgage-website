import Link from "next/link"
export const CTASection = () => {
  return (
    <section className="bg-ivory text-navy px-6 md:px-16 lg:px-24 py-20">
      <span className="text-gold text-sm uppercase tracking-widest ">
        YOUR NEXT STEP
      </span>
      <h2 className="text-3xl md:text-5xl font-light mt-4 mb-4">
        Ready to Make Your Dream Home a Reality?
      </h2>
      <p className="max-w-md text-lg">
        Take the first step towards your new home with expert mortgage guidance.
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8">
        <Link
          href="/contact"
          className="w-full sm:w-auto text-center bg-navy text-ivory px-8 py-4 rounded-lg"
        >
          Book a Consultation →
        </Link>
        <Link
          href="/calculator"
          className="w-full sm:w-auto text-center border border-navy px-8 py-4 rounded-lg"
        >
          Mortgage Calculator
        </Link>
      </div>
    </section>
  );
}
