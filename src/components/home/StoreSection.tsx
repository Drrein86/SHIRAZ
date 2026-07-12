"use client";

import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export type StoreInfo = {
  eyebrow: string;
  title: string;
  address: string;
  phone: string;
  phoneLabel: string;
  hoursLabel: string;
  hoursWeek: string;
  hoursFri: string;
  directions: string;
  whatsapp: string;
  whatsappLabel: string;
  mapQuery: string;
};

export function StoreSection({ store }: { store: StoreInfo }) {
  const { t } = useI18n();

  return (
    <section id="visit" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-gold">
              {store.eyebrow || t.store.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-light text-ink md:text-4xl">
              {store.title || t.store.title}
            </h2>

            <ul className="mt-8 space-y-5 text-sm text-mocha">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
                <span>{store.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
                <span>
                  {store.phoneLabel || t.store.phoneLabel}: {store.phone}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
                <span>
                  {store.hoursLabel || t.store.hoursLabel}
                  <br />
                  {store.hoursWeek || t.store.hoursWeek}
                  <br />
                  {store.hoursFri || t.store.hoursFri}
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={`https://maps.google.com/?q=${encodeURIComponent(store.mapQuery)}`}
                variant="solid"
              >
                {store.directions || t.store.directions}
              </Button>
              <Button href={store.whatsapp} variant="outline">
                <MessageCircle className="me-2 h-3.5 w-3.5" strokeWidth={1.25} />
                {store.whatsappLabel || t.store.whatsapp}
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:h-full lg:min-h-[22rem]">
              <iframe
                title="SHIRAZ Store Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(store.mapQuery)}&output=embed`}
                className="h-full w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
