import { Link } from "@tanstack/react-router";
import logo from "@/assets/ojas-logo.png";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const quickProducts = [
  "Glycerine IP & BP",
  "Citric Acid Monohydrate",
  "Iso Propyl Alcohol",
  "Sorbitol 70% IP & BP",
  "Magnesium Stearate IP",
  "Niacinamide",
];

export function Footer() {
  return (
    <footer className="bg-[color:var(--brand-dark)] text-primary-foreground/80">
      {/* Main footer grid */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Column 1 — Brand */}
          <div className="lg:col-span-1">
            {/* Logo on dark bg — white background pill */}
            <Link to="/" className="inline-block">
              <span className="inline-flex items-center rounded-md bg-white px-3 py-1.5">
                <img
                  src={logo}
                  alt="Ojas Pharmaceuticals"
                  className="h-10 w-auto object-contain"
                />
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/65 max-w-xs">
              Trusted pharmaceutical raw material suppliers with a pan-India distribution network. Quality, purity and consistency in every formulation.
            </p>

            {/* CTA button */}
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-white hover:text-[color:var(--brand-dark)] transition-all duration-300"
            >
              Send Enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Column 2 — Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/50 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="group flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200"
                  >
                    <span className="h-px w-4 bg-primary transition-all duration-300 group-hover:w-6" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Products */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/50 mb-5">
              Featured Products
            </h4>
            <ul className="space-y-3">
              {quickProducts.map((p) => (
                <li key={p}>
                  <Link
                    to="/products"
                    className="group flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/50 mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:8766651958"
                  className="flex items-start gap-3 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <span>+91 87666 51958</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:01493460250"
                  className="flex items-start gap-3 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <span>Landline: 01493-460250</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:Info@ojaspharma.in"
                  className="flex items-start gap-3 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <span>Info@ojaspharma.in</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-primary-foreground/70">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <span className="leading-relaxed">
                    S-SF 49, Second Floor, Capital Highstreet,<br />
                    Phool Bagh Chowk, Bhiwadi,<br />
                    Distt. Alwar, Rajasthan 301019
                  </span>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Bottom bar */}
      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} Ojas Pharmaceuticals. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="text-xs text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
