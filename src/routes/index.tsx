import { createFileRoute, Link } from "@tanstack/react-router";
import heroLab from "@/assets/hero-pharma.jpg";
import flasks from "@/assets/flasks.jpg";
import aboutWarehouse from "@/assets/about-warehouse.jpg";
import cardProducts from "@/assets/card-products.jpg";
import cardAbout from "@/assets/card-about.jpg";
import cardContact from "@/assets/card-contact.jpg";
import { Pill, Beaker, TestTube, ArrowRight, FlaskConical, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ojas Pharmaceuticals — Trusted Pharma Solutions" },
      { name: "description", content: "Ojas Pharmaceuticals — supplying high quality pharmaceutical raw materials and solutions across India." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Pill, title: "Lab Tested", text: "Every batch passes rigorous quality control protocols in our certified pharmaceutical laboratories." },
  { icon: Beaker, title: "Pure Compounds", text: "High-purity pharmaceutical compounds engineered for research and therapeutic use." },
  { icon: TestTube, title: "Custom Formulations", text: "Tailored pharmaceutical formulations developed to meet exact specifications and standards." },
];

const productPreview = [
  { icon: FlaskConical, label: "Pharmaceuticals", samples: ["Glycerine IP & BP", "Citric Acid Monohydrate", "Iso Propyl Alcohol", "Sorbitol 70% IP & BP", "Calcium Carbonate IP & BP", "Magnesium Stearate IP"] },
  { icon: Sparkles, label: "Cosmetics", samples: ["SLES 70% and 28%", "Niacinamide", "Vitamin E", "Titanium Dioxide", "Salicylic Acid", "Xanthan Gum FNCS"] },
];

function Index() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative h-[580px] md:h-[680px] w-full overflow-hidden">
        <img src={heroLab} alt="Pharmaceutical laboratory" className="absolute inset-0 h-full w-full object-cover object-center" width={736} height={736} />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--brand-dark)]/85 via-[color:var(--brand-dark)]/50 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
          <div className="max-w-2xl text-primary-foreground">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight animate-fade-in-up">
              Ojas Pharmaceuticals delivering trusted healthcare solutions.
            </h1>
            <p className="mt-6 text-base md:text-xl text-primary-foreground/85 leading-relaxed animate-fade-in-up delay-100">
              We supply industry-grade pharmaceutical raw materials and finished products trusted by hospitals, manufacturers and distributors across India. Quality, purity and consistency in every formulation.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up delay-200">
              <Link to="/products">
                <button className="rounded-sm bg-primary px-8 md:px-10 py-3 md:py-4 text-base md:text-lg font-medium text-primary-foreground shadow-lg hover:bg-[color:var(--brand-dark)] hover:-translate-y-0.5 transition-all duration-300">
                  EXPLORE
                </button>
              </Link>
              <Link to="/contact">
                <button className="rounded-sm border border-primary-foreground/80 bg-transparent px-8 md:px-10 py-3 md:py-4 text-base md:text-lg font-medium text-primary-foreground hover:bg-primary-foreground hover:text-[color:var(--brand-dark)] hover:-translate-y-0.5 transition-all duration-300">
                  CONTACT US
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PHARMACEUTICAL EXCELLENCE */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center scroll-reveal">
            <p className="text-base md:text-lg text-muted-foreground">Discover the depth of</p>
            <h2 className="section-heading underline-accent mt-2">our pharmaceutical excellence</h2>
          </div>

          <div className="mt-20 grid items-center gap-14 md:grid-cols-2">
            <ul className="space-y-10">
              {features.map((f, i) => (
                <li key={f.title} className={`flex gap-6 scroll-reveal delay-${i + 1}`}>
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[color:var(--brand)]/30 text-[color:var(--brand)] transition-transform duration-300 hover:scale-110">
                    <f.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-[color:var(--brand-dark)]">{f.title}</h3>
                    <p className="mt-2 text-base md:text-lg leading-relaxed text-muted-foreground">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex justify-center scroll-reveal delay-3">
              <img src={flasks} alt="Assortment of pharmaceutical pills and capsules" loading="lazy" width={1024} height={1024} className="max-w-lg w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 md:py-28 bg-[color:var(--brand-light)]/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="flex justify-center scroll-reveal">
              <img
                src={aboutWarehouse}
                alt="Ojas Pharmaceuticals distribution facility"
                loading="lazy"
                width={1024}
                height={768}
                className="max-w-lg w-full rounded-sm shadow-xl"
              />
            </div>
            <div className="scroll-reveal delay-2">
              <p className="text-base md:text-lg text-muted-foreground">Get to know us</p>
              <h2 className="section-heading mt-2">Who We Are</h2>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-muted-foreground">
                <strong className="text-[color:var(--brand-dark)]">OJAS PHARMACEUTICALS</strong> has a trusted and well-established supply chain network for supplying pharmaceutical raw materials, APIs and formulations to the Pharmaceutical, Healthcare, Nutraceutical, Cosmetics, Veterinary and other allied industries.
              </p>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-muted-foreground">
                With a wide distribution network across India, we support and serve our customer base on a pan-India basis through our professional team — backed by 25+ years of expertise and a commitment to quality in every formulation.
              </p>
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-6 md:px-8 py-2 md:py-3 text-base md:text-lg font-medium text-primary-foreground shadow hover:bg-[color:var(--brand-dark)] hover:-translate-y-0.5 transition-all duration-300">
                View More <ArrowRight className="h-4 md:h-5 w-4 md:w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center scroll-reveal">
            <p className="text-base md:text-lg text-muted-foreground">What we offer</p>
            <h2 className="section-heading underline-accent mt-2">Our Products</h2>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
              A comprehensive range of pharmaceutical and cosmetics raw materials sourced with strict quality standards.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {productPreview.map(({ icon: Icon, label, samples }, i) => (
              <div key={label} className={`rounded-sm border border-border bg-card p-8 shadow-sm hover:shadow-lg transition-all duration-300 scroll-reveal delay-${i + 1}`}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border border-[color:var(--brand)]/30 text-[color:var(--brand)]">
                    <Icon className="h-6 w-6 md:h-7 md:w-7" />
                  </span>
                  <h3 className="text-lg md:text-xl font-semibold text-[color:var(--brand-dark)]">{label}</h3>
                </div>
                <ul className="grid grid-cols-2 gap-2">
                  {samples.map((name) => (
                    <li key={name} className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--brand)]" />
                      {name}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs md:text-sm text-muted-foreground italic">…and many more</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center scroll-reveal delay-3">
            <Link to="/products" className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 md:px-10 py-3 md:py-4 text-base md:text-lg font-medium text-primary-foreground shadow hover:bg-[color:var(--brand-dark)] hover:-translate-y-0.5 transition-all duration-300">
              View All Products <ArrowRight className="h-4 md:h-5 w-4 md:w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="py-20 md:py-24 bg-[color:var(--brand-light)]/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:gap-8 md:grid-cols-3">
            {([
              { to: "/about" as const, title: "About Us", text: "25+ years of expertise in pharmaceutical supply chain across India.", cta: "Learn More", img: cardAbout },
              { to: "/products" as const, title: "Our Products", text: "Comprehensive catalog of APIs, excipients and cosmetics raw materials.", cta: "View Products", img: cardProducts },
              { to: "/contact" as const, title: "Contact Us", text: "Get in touch for orders, partnerships or any product enquiries.", cta: "Reach Out", img: cardContact },
            ] as const).map((c, i) => (
              <Link
                key={c.title}
                to={c.to}
                className={`group relative overflow-hidden rounded-sm shadow-md h-72 flex flex-col justify-end transition-all duration-300 hover:shadow-xl hover:-translate-y-1 scroll-reveal delay-${i + 1}`}
              >
                {/* Background image */}
                <img
                  src={c.img}
                  alt={c.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--brand-dark)]/90 via-[color:var(--brand-dark)]/40 to-transparent" />
                {/* Text content */}
                <div className="relative z-10 p-6 text-primary-foreground">
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-primary-foreground/80 leading-relaxed">{c.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white/90 group-hover:text-white">
                    {c.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
