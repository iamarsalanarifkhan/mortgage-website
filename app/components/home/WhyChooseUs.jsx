
import { benefits } from "@/data/benefits";
export const WhyChooseUs = () => {
  return (
    <section className="bg-navy text-ivory px-6 md:px-16 lg:px-24 py-16">
      <h2 className="text-3xl md:text-5xl font-light mb-10">Why Choose Us?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <div
              key={benefit.id}
              className="border border-gold/30 p-8 rounded-2xl"
            >
              <Icon size={32} className="text-gold mb-6" />
              <h3 className="text-xl font-medium mb-3">{benefit.title}</h3>
              <p className="text-ivory/80 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          );
       })}
      </div>
    </section>
  );
}
