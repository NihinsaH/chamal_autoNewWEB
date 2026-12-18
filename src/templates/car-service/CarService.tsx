import "@fontsource-variable/oswald";
import { ArrowRightIcon, CheckIcon, StarIcon } from "@heroicons/react/20/solid";
import {
  BoltIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ClockIcon,
  CloudIcon,
  Cog6ToothIcon,
  CpuChipIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import ColorSwitcher from "@/template-kit/ColorSwitcher";
import CategorySwitcher from "@/template-kit/CategorySwitcher";
import SiteHeader from "@/template-kit/SiteHeader";
import Photo from "@/template-kit/Photo";
import MapEmbed from "@/template-kit/MapEmbed";
import Reveal from "@/template-kit/Reveal";
import SocialLinks from "@/template-kit/SocialIcons";
import BackToTop from "@/template-kit/BackToTop";
import CookiesCont from "@/template-kit/CooliesContainer";
import { carServicePalettes } from "@/template-kit/palettes";
import AppointmentForm from "./AppointmentForm";
import TemplateCredit from "@/template-kit/TemplateCredit";

// Font is self-hosted via @fontsource (see globals.css .font-display-oswald)
const display = { variable: "font-display-oswald" };

export type CarServiceContent = typeof import("@/content/template.json");

type Props = {
  content: CarServiceContent;
  locale: string;
};

const serviceIcons: { [key: string]: typeof BoltIcon } = {
  wrench: WrenchScrewdriverIcon,
  chip: CpuChipIcon,
  shield: ShieldCheckIcon,
  cloud: CloudIcon,
  bolt: BoltIcon,
  cog: Cog6ToothIcon,
};

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

function Logo({ c }: { c: CarServiceContent }) {
  return (
    <a href="#" className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand text-on-brand">
        <WrenchScrewdriverIcon className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold uppercase tracking-wide sm:text-2xl">{c.general.companyName}</span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] opacity-60">{c.general.companyTagline}</span>
      </span>
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">
      <span className="flex gap-1" aria-hidden="true">
        <span className="h-3 w-1 -skew-x-12 bg-brand" />
        <span className="h-3 w-1 -skew-x-12 bg-brand/60" />
        <span className="h-3 w-1 -skew-x-12 bg-brand/30" />
      </span>
      {children}
    </p>
  );
}

export default function CarService({ content: c, locale }: Props) {
  return (
    <ColorSwitcher palettes={carServicePalettes} label={c.general.colorPicker}>
      <div className={`${display.variable} bg-white text-neutral-900`}>
        <CategorySwitcher locale={locale} />
        <TopBar c={c} />
        <SiteHeader
          variant="dark"
          logo={<Logo c={c} />}
          nav={c.nav}
          cta={c.cta}
          locale={locale}
          openLabel={c.general.open}
          closeLabel={c.general.close}
          fontClassName={display.variable}
          ctaClassName="rounded-md uppercase tracking-wider"
        />
        <main>
          <Hero c={c} />
          <VehicleTypes c={c} />
          <About c={c} />
          <Services c={c} />
          <SpareParts c={c} />
          <Gallery c={c} />
          <Testimonials c={c} />
          <Brands c={c} />
          <Contact c={c} />
        </main>
        <Footer c={c} />
        <BackToTop label={c.general.backToTop} />
        <CookiesCont locale={locale} />
      </div>
    </ColorSwitcher>
  );
}

function TopBar({ c }: { c: CarServiceContent }) {
  const topbar = c.topbar;
  return (
    <div className="border-b border-white/10 bg-neutral-900 text-xs text-white/70">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-6 px-6 py-2.5 lg:px-8">
        <div className="flex items-center gap-6">
          <span className="hidden items-center gap-2 md:flex">
            <ClockIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            {topbar.hours}
          </span>
          <a href={`mailto:${topbar.email}`} className="hidden items-center gap-2 transition hover:text-white lg:flex">
            <EnvelopeIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            {topbar.email}
          </a>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden items-center gap-2 lg:flex">
            <MapPinIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            {topbar.address}
          </span>
          <a href={tel(topbar.phone)} className="flex items-center gap-2 font-semibold text-white">
            <PhoneIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            {topbar.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

function Hero({ c }: { c: CarServiceContent }) {
  const hero = c.hero as typeof c.hero & { whatsappCta?: { title: string; url: string } };
  return (
    <section id={hero.id} className="relative isolate scroll-mt-20 overflow-hidden bg-neutral-950 text-white">
      <Photo src={hero.image} label={hero.imageLabel} tone="dark" priority className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-neutral-950 via-neutral-950/85 to-neutral-950/40" />
      <div aria-hidden="true" className="absolute -bottom-24 right-[10%] -z-10 hidden h-[140%] w-40 rotate-[20deg] bg-brand/80 lg:block" />
      <div aria-hidden="true" className="absolute -bottom-24 right-[calc(10%+11rem)] -z-10 hidden h-[140%] w-8 rotate-[20deg] bg-brand/40 lg:block" />
      <div className="mx-auto grid max-w-[1920px] items-center gap-14 px-6 py-20 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:py-32 xl:gap-24">
        <div className="motion-safe:animate-fade-up">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl xl:text-8xl">
            {hero.titleStart} <span className="text-brand">{hero.titleHighlight}</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">{hero.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={hero.primaryCta.url}
              className="group inline-flex items-center gap-2 rounded-md bg-brand px-7 py-4 text-sm font-bold uppercase tracking-wider text-on-brand transition hover:brightness-110"
            >
              {hero.primaryCta.title}
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.url}
              className="inline-flex items-center gap-2 rounded-md px-7 py-4 text-sm font-bold uppercase tracking-wider ring-1 ring-inset ring-white/30 transition hover:bg-white hover:text-neutral-950"
            >
              <PhoneIcon className="h-4 w-4" aria-hidden="true" />
              {hero.secondaryCta.title}
            </a>
            {hero.whatsappCta && (
              <a
                href={hero.whatsappCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:brightness-110"
              >
                <ChatBubbleLeftRightIcon className="h-4 w-4" aria-hidden="true" />
                {hero.whatsappCta.title}
              </a>
            )}
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-white/80">
            {hero.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <CheckCircleIcon className="h-5 w-5 text-brand" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="motion-safe:animate-fade-up [animation-delay:150ms]">
          <AppointmentForm email={c.topbar.email} labels={hero.form} />
        </div>
      </div>
    </section>
  );
}

function VehicleTypes({ c }: { c: CarServiceContent }) {
  return (
    <section className="bg-brand text-on-brand">
      <dl className="mx-auto grid max-w-[1920px] grid-cols-2 px-6 lg:grid-cols-4 lg:px-8">
        {c.stats.map((stat) => (
          <div key={stat.label} className="border-on-brand/20 px-4 py-10 text-center lg:border-l lg:first:border-l-0">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-4xl font-bold uppercase sm:text-5xl lg:text-6xl">{stat.value}</dd>
            <dd className="mt-2 text-sm font-semibold uppercase tracking-wider opacity-80">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, light = false, center = false }: { eyebrow: string; title: string; description?: string; light?: boolean; center?: boolean }) {
  if (center) {
    return (
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none sm:text-5xl lg:text-6xl">{title}</h2>
        {description && <p className={`mt-6 text-lg leading-8 ${light ? "text-white/60" : "text-neutral-600"}`}>{description}</p>}
      </Reveal>
    );
  }
  return (
    <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none sm:text-5xl lg:text-6xl">{title}</h2>
      </div>
      {description && (
        <p className={`max-w-xl text-lg leading-8 lg:justify-self-end ${light ? "text-white/60" : "text-neutral-600"}`}>{description}</p>
      )}
    </Reveal>
  );
}

function Services({ c }: { c: CarServiceContent }) {
  const services = c.services;
  return (
    <section id={services.id} className="scroll-mt-20 bg-neutral-100 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <SectionHeading eyebrow={services.eyebrow} title={services.title} description={services.description} />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, index) => {
            const Icon = serviceIcons[item.icon] ?? WrenchScrewdriverIcon;
            return (
              <Reveal key={item.title} delay={(index % 3) * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-neutral-950 hover:text-white hover:shadow-2xl sm:p-10">
                  <span aria-hidden="true" className="absolute right-6 top-4 font-display text-7xl font-bold text-neutral-100 transition group-hover:text-white/5">
                    0{index + 1}
                  </span>
                  <span className="relative grid h-14 w-14 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-on-brand">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-8 font-display text-2xl font-semibold uppercase">{item.title}</h3>
                  <p className="relative mt-3 leading-7 text-neutral-600 transition group-hover:text-white/60">{item.description}</p>
                  <p className="relative mt-6 border-t border-neutral-900/10 pt-5 text-sm font-bold uppercase tracking-wider text-brand transition group-hover:border-white/10">
                    {item.price}
                  </p>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition duration-500 group-hover:scale-x-100" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About({ c }: { c: CarServiceContent }) {
  const about = c.about;
  return (
    <section id={about.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1920px] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <Reveal className="relative pb-10 pl-10">
          <div aria-hidden="true" className="absolute bottom-0 left-0 h-2/3 w-2/3 rounded-2xl bg-brand/15" />
          <Photo
            src={about.image}
            label={about.imageLabel}
            className="relative aspect-[4/5] rounded-2xl"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <div className="absolute bottom-0 right-6 rounded-2xl bg-brand p-8 text-on-brand shadow-2xl sm:right-10">
            <p className="font-display text-6xl font-bold leading-none">{about.badge.value}</p>
            <p className="mt-2 max-w-[8rem] text-sm font-bold uppercase tracking-wider">{about.badge.label}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">{about.title}</h2>
          <p className="mt-6 text-lg leading-8 text-neutral-600">{about.description}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {about.checklist.map((item) => (
              <li key={item} className="flex items-center gap-3 font-medium">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-brand text-on-brand">
                  <CheckIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a href={tel(c.topbar.phone)} className="group mt-12 inline-flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-neutral-950 text-white transition group-hover:bg-brand group-hover:text-on-brand">
              <PhoneIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm text-neutral-500">{about.phoneLabel}</span>
              <span className="font-display text-2xl font-bold">{c.topbar.phone}</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function SpareParts({ c }: { c: CarServiceContent }) {
  const sp = (c as unknown as { spareParts: { id: string; eyebrow: string; title: string; description: string; note: string; items: { icon: string; title: string; description: string }[]; cta: { title: string; url: string } } }).spareParts;
  return (
    <section id={sp.id} className="scroll-mt-20 bg-neutral-950 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <SectionHeading eyebrow={sp.eyebrow} title={sp.title} description={sp.description} light />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sp.items.map((item, index) => {
            const Icon = serviceIcons[item.icon] ?? WrenchScrewdriverIcon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 transition hover:bg-white/10">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand text-on-brand">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold uppercase">{item.title}</h3>
                  <p className="mt-3 leading-7 text-white/60">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand/10 p-8 ring-1 ring-brand/30 sm:flex-row sm:items-center">
          <p className="max-w-3xl text-sm leading-7 text-white/80">
            <span className="font-semibold text-white">Note: </span>
            {sp.note}
          </p>
          <a
            href={sp.cta.url}
            className="inline-flex flex-none items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wider text-on-brand transition hover:brightness-110"
          >
            {sp.cta.title}
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery({ c }: { c: CarServiceContent }) {
  const gallery = (c as unknown as { gallery: { id: string; eyebrow: string; title: string; description: string; items: { image: string; label: string; caption: string }[] } }).gallery;
  return (
    <section id={gallery.id} className="scroll-mt-20 bg-neutral-100 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} description={gallery.description} />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.items.map((item, index) => (
            <Reveal key={`${item.caption}-${index}`} delay={(index % 4) * 0.08}>
              <figure className="group overflow-hidden rounded-2xl bg-white shadow-sm">
                <Photo
                  src={item.image}
                  label={item.label}
                  className="aspect-[4/3] transition duration-500 group-hover:scale-[1.02]"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <figcaption className="border-t border-neutral-100 px-5 py-4 text-sm font-medium text-neutral-600">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

type ReviewItem = { quote: string; name: string; car: string };

function Testimonials({ c }: { c: CarServiceContent }) {
  const t = c.testimonials as typeof c.testimonials & { id?: string; placeholderTitle?: string; placeholderBody?: string };
  const items = (t.items as unknown as ReviewItem[]) ?? [];
  return (
    <section id={t.id ?? "reviews"} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        {items.length > 0 ? (
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.08}>
                <figure className="relative flex h-full flex-col rounded-2xl bg-neutral-100 p-8 sm:p-10">
                  <span aria-hidden="true" className="absolute right-8 top-4 font-display text-8xl leading-none text-brand/20">
                    &rdquo;
                  </span>
                  <div className="flex gap-1 text-brand" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <StarIcon key={star} className="h-5 w-5" />
                    ))}
                  </div>
                  <blockquote className="mt-6 flex-1 text-lg leading-8">{item.quote}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-neutral-950 font-display text-lg font-bold text-white">
                      {item.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold">{item.name}</span>
                      <span className="text-sm text-neutral-500">{item.car}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-16">
            <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-8 py-14 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand">
                <StarIcon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold uppercase text-neutral-900">{t.placeholderTitle}</h3>
              <p className="mt-3 leading-7 text-neutral-600">{t.placeholderBody}</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Brands({ c }: { c: CarServiceContent }) {
  return (
    <section className="border-y border-neutral-900/10 py-12">
      <div className="mx-auto flex max-w-[1920px] flex-col items-center gap-8 px-6 lg:flex-row lg:px-8">
        <p className="flex-none text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">{c.brands.title}</p>
        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:justify-between">
          {c.brands.items.map((brand) => (
            <li key={brand} className="font-display text-2xl font-bold uppercase text-neutral-300 transition hover:text-neutral-900">
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact({ c }: { c: CarServiceContent }) {
  const contact = c.contact as typeof c.contact & { whatsappLabel?: string; whatsappNumber?: string; whatsappUrl?: string };
  const items = [
    { icon: MapPinIcon, label: contact.addressLabel, value: c.topbar.address },
    { icon: PhoneIcon, label: contact.phoneLabel, value: c.topbar.phone, href: tel(c.topbar.phone) },
    { icon: ChatBubbleLeftRightIcon, label: contact.whatsappLabel ?? "WhatsApp", value: contact.whatsappNumber ?? "", href: contact.whatsappUrl ?? "#" },
    { icon: EnvelopeIcon, label: contact.emailLabel, value: c.topbar.email, href: `mailto:${c.topbar.email}` },
    { icon: ClockIcon, label: contact.hoursLabel, value: c.topbar.hours },
  ];
  return (
    <section id={contact.id} className="scroll-mt-20 bg-neutral-950 py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-[1920px] gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase sm:text-5xl lg:text-6xl">{contact.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">{contact.description}</p>
          <dl className="mt-12 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.label} className="relative rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10">
                <dt className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-brand">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                  {item.label}
                </dt>
                <dd className="mt-3 font-medium break-words">
                  {item.href ? (
                    <a href={item.href} className="after:absolute after:inset-0" target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          <MapEmbed
            query={c.topbar.address}
            title={contact.mapLabel}
            consent={contact.mapConsent}
            className="h-full min-h-[22rem] rounded-2xl"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ c }: { c: CarServiceContent }) {
  const footer = c.footer as typeof c.footer & { whatsappLabel?: string; whatsappUrl?: string };
  const year = new Date().getFullYear();
  return (
    <footer className="bg-black text-white/60">
      <div className="mx-auto grid max-w-[1920px] gap-12 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="text-white">
          <Logo c={c} />
          <p className="mt-6 max-w-xs text-sm leading-6 text-white/60">{footer.description}</p>
          <SocialLinks
            items={footer.social}
            className="mt-6 flex gap-3"
            linkClassName="grid h-10 w-10 place-items-center rounded-md bg-white/5 text-white/70 transition hover:bg-brand hover:text-on-brand"
          />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold uppercase text-white">{footer.servicesTitle}</h3>
          <ul className="mt-6 space-y-3 text-sm">
            {c.services.items.map((item) => (
              <li key={item.title}>
                <a href={`#${c.services.id}`} className="group inline-flex items-center gap-2 transition hover:text-white">
                  <ArrowRightIcon className="h-3 w-3 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold uppercase text-white">{footer.navTitle}</h3>
          <ul className="mt-6 space-y-3 text-sm">
            {c.nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition hover:text-white">{item.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold uppercase text-white">{footer.contactTitle}</h3>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPinIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              {c.topbar.address}
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              <a href={tel(c.topbar.phone)} className="transition hover:text-white">{c.topbar.phone}</a>
            </li>
            <li className="flex gap-3">
              <ChatBubbleLeftRightIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              <a href={footer.whatsappUrl ?? "#"} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">{footer.whatsappLabel ?? "WhatsApp"}: {c.contact.whatsappNumber}</a>
            </li>
            <li className="flex gap-3">
              <EnvelopeIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              <a href={`mailto:${c.topbar.email}`} className="transition hover:text-white">{c.topbar.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1920px] px-6 py-8 text-xs lg:px-8">
          &copy; {year} {c.general.copyright}<TemplateCredit />
        </p>
      </div>
    </footer>
  );
}
