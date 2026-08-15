import { stats } from "@/lib/data/testimonials";
import { AnimatedNumber } from "@/components/animated-number";

export function StatsBar() {
  return (
    <section className="bg-navy py-16">
      <div className="container-site grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} className="text-center lg:text-left">
            <p className="font-heading text-4xl font-semibold text-gold sm:text-5xl">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-cream/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
