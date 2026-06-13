"use client";

import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { RESTAURANT_INFO } from "@/config/restaurant";
import { SOCIAL_LINKS } from "@/config/social";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

const socialItems = [
  { key: "instagram" as const, icon: Instagram, label: "Instagram" },
  { key: "tiktok" as const, icon: TikTokIcon, label: "TikTok" },
  { key: "whatsapp" as const, icon: WhatsAppIcon, label: "WhatsApp" },
];

export function Contacto() {
  return (
    <section
      id="contacto"
      className="relative bg-branza-black py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <SectionHeading
          label="Contacto"
          title="Visítanos"
          description="Estamos listos para recibirte. Ven con amigos, familia o pareja."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <FadeIn direction="right">
            <div className="space-y-5">
              <div className="flex items-start gap-4 rounded-branza border border-warm bg-branza-green-dark p-6 transition-all duration-300 hover:border-branza-green/40">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-branza-warm" />
                <div>
                  <h3 className="font-sans text-sm uppercase tracking-wide text-branza-cream">
                    Dirección
                  </h3>
                  <p className="mt-1 font-sans text-sm text-branza-muted">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-branza border border-warm bg-branza-green-dark p-6 transition-all duration-300 hover:border-branza-green/40">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-branza-warm" />
                <div>
                  <h3 className="font-sans text-sm uppercase tracking-wide text-branza-cream">
                    Teléfono
                  </h3>
                  <p className="mt-1 font-sans text-sm text-branza-muted">
                    {RESTAURANT_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-branza border border-warm bg-branza-green-dark p-6 transition-all duration-300 hover:border-branza-green/40">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-branza-warm" />
                <div>
                  <h3 className="font-sans text-sm uppercase tracking-wide text-branza-cream">
                    Horario
                  </h3>
                  <p className="mt-1 font-sans text-sm text-branza-muted">
                    {RESTAURANT_INFO.schedule}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                {socialItems.map(({ key, icon: Icon, label }) => {
                  const href = SOCIAL_LINKS[key];
                  return (
                    <a
                      key={key}
                      href={href || "#"}
                      target={href ? "_blank" : undefined}
                      rel={href ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      onClick={(e) => {
                        if (!href) e.preventDefault();
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-warm text-branza-warm transition-all duration-300 hover:border-branza-green hover:text-branza-green hover:shadow-green-glow"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="flex aspect-[4/3] items-center justify-center rounded-branza border border-warm bg-branza-green-dark lg:aspect-auto lg:min-h-[400px]">
              <div className="text-center">
                <MapPin className="mx-auto h-12 w-12 text-branza-warm/30" />
                <p className="mt-4 font-serif text-lg italic text-branza-muted/60">
                  Mapa — próximamente
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
