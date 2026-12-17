import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Wrench,
  Flame,
  Disc,
  Gauge,
  Lightbulb,
  Zap,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { ProductService } from '@/services/product.service';
import { ProductCard } from '@/components/product/ProductCard';
import { VehicleFinderBar } from '@/components/shared/VehicleFinderBar';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { FlashDealCountdown } from '@/components/shared/FlashDealCountdown';

export const metadata = {
  title: 'Eluvathingal Spare Parts | Performance & Replacement Auto Components',
  description:
    'Master every corner with precision-engineered automotive parts, guaranteed vehicle fitment, and free express shipping from Eluvathingal Spare Parts.',
};

export default async function HomePage() {
  const { products } = await ProductService.getProducts({ first: 12 });
  const flashDeals = ProductService.getFlashDeals();

  const trendingProducts = products.filter((p) =>
    ['prod-kn-filter', 'prod-mobil-oil', 'prod-kw-coilover', 'prod-philips-led'].includes(
      p.id
    )
  ).length > 0
    ? products.filter((p) =>
        ['prod-kn-filter', 'prod-mobil-oil', 'prod-kw-coilover', 'prod-philips-led'].includes(
          p.id
        )
      )
    : products.slice(0, 4);

  const categories = [
    {
      name: 'Engine Components',
      slug: 'engine',
      count: '1,240 Parts Available',
      icon: Gauge,
    },
    {
      name: 'Braking Systems',
      slug: 'brakes',
      count: '870 Parts Available',
      icon: Disc,
    },
    {
      name: 'Suspension & Steering',
      slug: 'suspension',
      count: '640 Parts Available',
      icon: Wrench,
    },
    {
      name: 'Performance Lighting',
      slug: 'lighting',
      count: '420 Parts Available',
      icon: Lightbulb,
    },
  ];

  const brands = [
    { name: 'BOSCH', highlight: false },
    { name: 'brembo', highlight: true },
    { name: 'DENSO', highlight: false },
    { name: 'NGK', highlight: false },
    { name: 'CASTROL', highlight: false },
    { name: 'MANN', highlight: false },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-28 lg:pt-20 lg:pb-36">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0 opacity-45">
          <Image
            src="https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=1920&q=80"
            alt="Performance Brake Rotor Background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
              <Flame className="w-4 h-4" />
              <span>Precision Automotive & Track Parts</span>
            </div>

            {/* Headline (Clear, readable, large) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Master Every Corner With Performance Braking
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed font-normal">
              Precision-engineered ceramic brake kits, factory replacement
              components, and motorsport upgrades tailored for your vehicle.
            </p>

            {/* CTA Button */}
            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                href="/products?category=brakes"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl hover:bg-red-700 active:scale-98 transition-all"
              >
                <span>Explore Brake Kits</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-4 text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-all backdrop-blur-xs"
              >
                <span>Browse All 3,000+ Parts</span>
              </Link>
            </div>

            {/* Social Proof & Trust Micro-Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">4.9/5</span>
                <span className="text-slate-400">(2,400+ verified drivers)</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>100% Direct Fit Guarantee</span>
              </span>
            </div>
          </div>

          {/* Vehicle Finder Floating Widget */}
          <div className="mt-14 sm:mt-18">
            <VehicleFinderBar />
          </div>
        </div>
      </section>

      {/* 2. EXPLORE CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore Categories
            </h2>
            <p className="mt-1 text-sm text-slate-600 font-normal">
              Professional-grade components engineered for every automotive system.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-7 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600 transition-transform group-hover:scale-110 mb-4 shadow-2xs">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                  {cat.name}
                </h3>
                <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {cat.count}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. FLASH DEALS (DARK SECTION) */}
      <section className="bg-slate-950 py-18 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Flash Deals Intro */}
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block rounded-md bg-red-600/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-400 border border-red-500/20">
                LIMITED TIME SPECIALS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Flash Deals
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md font-normal">
                Massive savings on high-demand performance upgrades and routine
                service components. Grab them before stock runs out.
              </p>

              {/* Live Countdown Timer */}
              <FlashDealCountdown />

              <div className="pt-3">
                <Link
                  href="/products?deals=true"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-slate-800 transition-colors"
                >
                  <span>Shop All Deals</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Flash Deals Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {flashDeals.map((deal) => (
                <div
                  key={deal.id}
                  className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/95 overflow-hidden shadow-lg transition-all duration-300 hover:border-red-500/50 hover:shadow-xl hover:shadow-red-950/30 hover:-translate-y-1"
                >
                  {/* Full-Bleed Image Frame with Floating Badge */}
                  <div className="relative aspect-4/3 w-full bg-slate-800 overflow-hidden">
                    <Link href={`/product/${deal.slug}`} className="relative block w-full h-full">
                      <Image
                        src={deal.image?.sourceUrl || ''}
                        alt={deal.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 35vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                    </Link>

                    {/* Floating Save Badge */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-sm">
                      <Zap className="w-3 h-3 fill-current" />
                      <span>SAVE {deal.savePercent}%</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {deal.brand}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Limited Stock</span>
                      </span>
                    </div>

                    <h3 className="text-[15px] sm:text-base font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 leading-snug min-h-[2.75rem] mb-4">
                      <Link href={`/product/${deal.slug}`}>{deal.name}</Link>
                    </h3>

                    {/* Price & Action */}
                    <div className="mt-auto pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xl sm:text-2xl font-black text-white tracking-tight">
                          {deal.salePrice}
                        </div>
                        <div className="text-xs font-semibold text-slate-500 line-through">
                          {deal.regularPrice}
                        </div>
                      </div>

                      <Link
                        href={`/product/${deal.slug}`}
                        className="h-10 px-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-600 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-red-700 active:scale-95 transition-all shadow-xs shadow-red-600/20"
                      >
                        <span>Claim Deal</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VALUE PROPOSITIONS (HIGH CONTRAST & CLEAR TEXT) */}
      <section className="border-b border-slate-200 bg-slate-50/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 border border-red-100">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  100% Genuine Guaranteed Fit
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed font-normal">
                  We source directly from accredited manufacturers to ensure
                  exacting OEM-level tolerances and bolt-on compatibility.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 border border-red-100">
                <Truck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Fast & Free Shipping
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed font-normal">
                  Same-day dispatch for orders confirmed before 2:00 PM. Enjoy
                  free standard shipping on all orders over ₹2,999.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 border border-red-100">
                <Wrench className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Expert Mechanic Support
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed font-normal">
                  Our certified parts specialists and technical mechanics are on
                  call to help you verify part numbers and vehicle fitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRUSTED PERFORMANCE BRANDS */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Trusted Performance Brands
          </h2>
          <p className="mt-1 text-sm text-slate-600 font-normal">
            We partner with industry-leading manufacturers for automotive reliability.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {brands.map((b) => (
              <Link
                key={b.name}
                href={`/products?search=${encodeURIComponent(b.name)}`}
                className="flex items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50/50 py-5 px-4 shadow-2xs hover:border-red-300 hover:bg-white hover:shadow-sm transition-all"
              >
                <span
                  className={`text-sm font-extrabold tracking-widest uppercase ${
                    b.highlight ? 'text-red-600 italic' : 'text-slate-800'
                  }`}
                >
                  {b.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRENDING ESSENTIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Trending Essentials
            </h2>
            <p className="mt-1 text-sm text-slate-600 font-normal">
              Highest-rated replacement components chosen by automotive enthusiasts this month.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="grid" />
          ))}
        </div>
      </section>

      {/* 6B. VERIFIED DRIVER REVIEWS (SOCIAL PROOF) */}
      <section className="bg-slate-50/70 border-t border-b border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                Trusted By Enthusiasts &amp; Workshops
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                4.9 / 5 Rated For Fitment &amp; Speed
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span>Based on 2,400+ verified part installations</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Marcus R.',
                vehicle: '2022 Porsche 911 GT3',
                part: 'Brembo Stage 3 Front Brake Kit',
                quote:
                  'Zero guesswork with the garage fitment selector. Everything bolted right up on the lift and arrived in 48 hours.',
              },
              {
                name: 'Daniel K.',
                vehicle: '2021 BMW M3 Competition',
                part: 'StopTech Braided Lines + Pads',
                quote:
                  'Pedal feel transformed at my last track day. Their specialist checked my caliper clearance over chat before shipping.',
              },
              {
                name: 'Arjun M.',
                vehicle: '2023 Honda Civic Type R',
                part: 'KW Variant 3 Coilover Kit',
                quote:
                  'Genuine factory-sealed hardware, tracked courier delivery, and TRACKDAY10 saved me nearly ₹15,000 at checkout.',
              },
            ].map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified Fit
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="text-sm font-bold text-slate-900">{review.name}</div>
                  <div className="text-xs text-slate-500">
                    {review.vehicle} • <span className="font-medium text-slate-700">{review.part}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. JOIN THE ELITE CLUB BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-red-800 via-red-700 to-red-800 p-8 sm:p-14 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Unlock 10% Off Your First Order
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Join the Eluvathingal Spare Parts Club
            </h2>
            <p className="text-sm sm:text-base text-red-100 leading-relaxed font-normal">
              Receive instant member voucher codes, OEM fitment alerts, and early
              access to flash restocks.
            </p>
          </div>

          <div className="w-full max-w-md">
            <NewsletterForm variant="banner" />
            <p className="mt-2.5 text-xs text-red-200">
              No spam. Unsubscribe anytime. View our Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
