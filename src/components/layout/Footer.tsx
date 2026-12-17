import Image from 'next/image';
import Link from 'next/link';
import { Globe, Mail, Phone, CreditCard } from 'lucide-react';
import { NewsletterForm } from '../shared/NewsletterForm';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center group transition-transform"
              aria-label="Eluvathingal Spare Parts Home"
            >
              <Image
                src="/images/logo-dark.png"
                alt="Eluvathingal Spare Parts"
                width={180}
                height={130}
                className="h-16 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>
            <p className="text-sm text-slate-100 max-w-sm leading-relaxed">
              Engineering for those who demand precision. Our components meet or
              exceed OEM specifications for silence, street, and track performance.
            </p>
            <div className="flex items-center gap-3 pt-2 text-white">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-100 hover:text-white hover:border-red-500 transition-colors"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-100 hover:text-white hover:border-red-500 transition-colors"
                aria-label="X (Twitter)"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="mailto:support@eluvathingalspareparts.com"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-100 hover:text-white hover:border-red-500 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:18005550199"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-100 hover:text-white hover:border-red-500 transition-colors"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Shop Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-100">
              <li>
                <Link href="/products?category=brakes" className="hover:text-red-400 transition-colors">
                  Braking Systems
                </Link>
              </li>
              <li>
                <Link href="/products?category=engine" className="hover:text-red-400 transition-colors">
                  Engine Components
                </Link>
              </li>
              <li>
                <Link href="/products?category=suspension" className="hover:text-red-400 transition-colors">
                  Suspension & Steering
                </Link>
              </li>
              <li>
                <Link href="/products?category=lighting" className="hover:text-red-400 transition-colors">
                  Performance Lighting
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-red-400 transition-colors">
                  Browse All Parts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Support & Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-100">
              <li>
                <Link href="/account" className="hover:text-red-400 transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Shipping & Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Warranty & Guarantee
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Join the Newsletter
            </h4>
            <p className="text-sm text-slate-100 leading-relaxed">
              Get the latest performance updates, fitment guides, and exclusive offers.
            </p>
            <NewsletterForm variant="footer" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-200">
          <p>© 2026 Eluvathingal Spare Parts. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1 text-slate-100 border border-slate-700 font-medium">
              <CreditCard className="w-3.5 h-3.5" />
              Visa
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1 text-slate-100 border border-slate-700 font-medium">
              Mastercard
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1 text-slate-100 border border-slate-700 font-medium">
              Amex
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1 text-slate-100 border border-slate-700 font-medium">
              PayPal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
