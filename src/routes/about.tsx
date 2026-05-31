import { createFileRoute } from "@tanstack/react-router";
import aboutBanner from "@/assets/about-banner.jpg";
import aboutWarehouse from "@/assets/about-warehouse.jpg";
import { Award, Users, ShieldCheck, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Ojas Pharmaceuticals" },
      { name: "description", content: "Learn about Ojas Pharmaceuticals — trusted pharmaceutical raw material suppliers across India." },
    ],
  }),
  component: AboutPage,
});

const whyChooseUs = [
  { icon: Award, title: "Product effectiveness", text: "We provide cost-effective and reliable pharmaceutical solutions." },
  { icon: ShieldCheck, title: "Consistency & dependability", text: "Great reputation built on trusted quality standards." },
  { icon: Users, title: "Customer satisfaction", text: "Long-term trust with every partnership we build." },
  { icon: TrendingUp, title: "Expert workforce", text: "Highly skilled specialists with deep pharmaceutical industry knowledge." },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="relative h-[300px] w-full overflow-hidden">
        <img src={aboutBanner} alt="Pharmaceutical facility" className="absolute inset-0 h-full w-full object-cover object-center" width={1200} height={800} />
        <div className="absolute inset-0 bg-[color:var(--brand-dark)]/70" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-primary-foreground">
          <h1 className="text-3xl md:text-4xl font-semibold underline-accent animate-fade-in-up">About Us</h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm md:text-base text-primary-foreground/85 leading-relaxed animate-fade-in-up delay-100">
            Trusted pharmaceutical raw material suppliers with a pan-India presence.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in-up">
              <h2 className="text-xl md:text-2xl font-semibold text-[color:var(--brand-dark)]">Who We Are?</h2>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                <strong className="text-[color:var(--brand-dark)]">OJAS PHARMACEUTICALS</strong> has a trusted and well established supply chain network for supplying pharmaceutical raw materials, APIs and formulations to the Pharmaceutical, Healthcare, Nutraceutical, Cosmetics, Veterinary and other allied industries. We have a wide distribution network across India, supporting and serving our customer base on a pan-India basis through our professional team.
              </p>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                We are a well-known company dedicated to providing a diverse range of pharmaceutical products. We have been successful in holding a significant part of the market due to the superiority of our offered goods, backed by a team of highly skilled specialists. To keep up with present market trends, we work hard to deliver a high-quality, well-accepted range to the market.
              </p>
            </div>
            <div className="flex justify-center animate-scale-in">
              <img src={aboutWarehouse} alt="Ojas Pharmaceuticals distribution facility" loading="lazy" width={1024} height={768} className="max-w-md w-full rounded-sm shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-[color:var(--brand-light)]/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center animate-fade-in-up">
            <h2 className="text-xl md:text-2xl font-semibold text-[color:var(--brand-dark)]">Why Choose Us?</h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base leading-relaxed text-muted-foreground">
              We have built a strong reputation in the market by providing high-quality pharmaceutical products for healthcare, hospitals, retail pharmacies and other services.
            </p>
            <p className="mt-2 text-center text-sm md:text-base font-medium text-[color:var(--brand-dark)]">The following are some of the reasons behind our industrial dominance:</p>
          </div>

          <div className="mt-12 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <div key={item.title} className="flex flex-col items-center rounded-sm border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[color:var(--brand)]/30 text-[color:var(--brand)]">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-sm md:text-base font-semibold text-[color:var(--brand-dark)]">{item.title}</h3>
                <p className="mt-2 text-sm md:text-base leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
