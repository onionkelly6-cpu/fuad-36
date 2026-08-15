import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data/categories";

export function CategoriesSection() {
  return (
    <section className="bg-beige/40 py-20 lg:py-28">
      <div className="container-site">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-ink">
            Browse
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Find your property type
          </h2>
          <p className="mt-3 text-muted-foreground">
            From starter condos to acreage ready for a build, browse listings by category.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.type}
              href={`/listings?type=${category.type}`}
              className="group relative aspect-4/5 overflow-hidden rounded-xl"
            >
              <Image
                src={category.image}
                alt={category.label}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-heading text-lg font-semibold text-cream">
                  {category.label}
                </h3>
                <p className="text-xs text-cream/75">
                  {category.count} {category.count === 1 ? "listing" : "listings"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
