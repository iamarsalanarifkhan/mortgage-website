import { steps } from "@/data/steps";

export const HowItWorks = () => {
  return (
    <section className="bg-ivory text-navy px-6 md:px-16 lg:px-24 py-16">
      <h2 className="text-3xl md:text-5xl font-light mb-10">
        Your Mortgage Journey
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step) => (
          <div key={step.id} className="pt-6">
            <div className="text-5xl text-gold font-light mb-4 border-b border-gold pb-4">
              {String(step.id).padStart(2, "0")}
            </div>
            <h3 className="text-xl font-medium mb-3">{step.title}</h3>
            <p className="text-navy/80 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
