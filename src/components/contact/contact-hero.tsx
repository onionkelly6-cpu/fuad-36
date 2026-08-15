"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MapPinned, Phone } from "lucide-react";
import { contactHeroImage } from "@/lib/data/images";
import { offices } from "@/lib/data/offices";

const primaryOffice = offices[0];

const quickContacts = [
  {
    icon: Phone,
    label: "Call Us",
    value: primaryOffice.phone,
    href: `tel:${primaryOffice.phone.replace(/[^\d+]/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email Us",
    value: primaryOffice.email,
    href: `mailto:${primaryOffice.email}`,
  },
  {
    icon: MapPinned,
    label: "Visit Us",
    value: primaryOffice.address,
    href: "#offices",
  },
];

export function ContactHero() {
  return (
    <>
      <section className="relative -mt-20 flex min-h-[56vh] w-full items-end pb-16 sm:pb-28">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={contactHeroImage}
            alt="A bright, welcoming Chesterfield Homes interior"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
        </div>

        <div className="container-site relative z-10 pt-40">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-gold"
          >
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-2xl text-balance font-heading text-4xl font-semibold text-cream sm:text-5xl"
          >
            Let&apos;s talk about your next move
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-xl text-balance text-lg text-cream/80"
          >
            Whether you&apos;re buying, selling, or just curious what your home is worth,
            send us a message and an agent will get back to you within one business day.
          </motion.p>
        </div>
      </section>

      <div className="container-site relative z-20 mt-6 sm:-mt-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {quickContacts.map(({ icon: Icon, label, value, href }, i) => (
            <motion.a
              key={label}
              href={href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 border-2 border-foreground bg-card p-5 shadow-brutal-sm transition-shadow hover:shadow-brutal"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-foreground bg-gold/15 text-gold-ink">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {label}
                </span>
                <span className="block truncate font-heading text-base font-semibold text-navy">
                  {value}
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </>
  );
}
