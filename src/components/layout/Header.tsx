'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Car,
  Menu,
  X,
  ChevronDown,
  Tag,
  Check,
  Truck,
} from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { useVehicleStore } from '@/store/vehicle.store';
import { useUIStore } from '@/store/ui.store';

const emptySubscribe = () => () => {};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { openCart, items } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { currentVehicle } = useVehicleStore();
  const { openVehicleModal, isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [promoVisible, setPromoVisible] = useState(true);
  const [copiedPromo, setCopiedPromo] = useState(false);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useVehicleStore.persist.rehydrate();
  }, []);

  const handleCopyPromo = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('TRACKDAY10').catch(() => {});
    }
    setCopiedPromo(true);
    setTimeout(() => setCopiedPromo(false), 2000);
  };

  const totalCartCount = mounted
    ? items.reduce((acc, item) => acc + item.quantity, 0)
    : 1;
  const totalWishlistCount = mounted ? wishlistItems.length : 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/products');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      {/* Conversion Announcement Bar */}
      {promoVisible && (
        <div className="bg-slate-950 text-white text-xs py-2 px-4 relative">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pr-6">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
              <Truck className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>
                <strong className="text-white">Free Shipping</strong> on orders over ₹2,999
              </span>
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-slate-200">
                <Tag className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Take 10% off with code</span>
              </span>
              <button
                type="button"
                onClick={handleCopyPromo}
                className="inline-flex items-center gap-1 rounded-md bg-red-600/90 hover:bg-red-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white transition-colors cursor-pointer"
                title="Copy promo code TRACKDAY10"
              >
                {copiedPromo ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <span>TRACKDAY10</span>
                )}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPromoVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="group flex items-center transition-transform hover:opacity-95"
            aria-label="Eluvathingal Spare Parts Home"
          >
            <Image
              src="/images/logo.png"
              alt="Eluvathingal Spare Parts"
              width={160}
              height={116}
              priority
              className="h-12 sm:h-13 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links (Clear, 14px font) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <Link
              href="/products"
              className={`transition-colors hover:text-red-600 py-1 ${
                pathname === '/products' || pathname.startsWith('/product')
                  ? 'border-b-2 border-red-600 text-red-600 font-bold'
                  : ''
              }`}
            >
              Shop by Category
            </Link>
            <Link
              href="/products?filter=brand"
              className="transition-colors hover:text-red-600 py-1"
            >
              Shop by Brand
            </Link>
            <button
              onClick={openVehicleModal}
              className="flex items-center gap-2 transition-colors hover:text-red-600 py-1 text-slate-700"
            >
              <Car className="w-4 h-4 text-red-600" />
              <span>Shop by Vehicle</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </nav>
        </div>

        {/* Search Bar (Comfortable height & clear 14px font) */}
        <div className="flex-1 max-w-md hidden md:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by SKU, OEM or Part name..."
              className="w-full h-11 rounded-full border border-slate-200/90 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 shadow-2xs transition-all focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/10"
            />
          </form>
        </div>

        {/* User Actions & Vehicle Status */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Saved Vehicle Badge (Desktop) */}
          {mounted && currentVehicle && (
            <button
              onClick={openVehicleModal}
              className="hidden xl:flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors shadow-2xs"
              title="Click to change your garage vehicle"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="truncate max-w-[160px]">
                {currentVehicle.year} {currentVehicle.model}
              </span>
            </button>
          )}

          {/* Account */}
          <Link
            href="/account"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-red-600 hover:bg-slate-100/80 transition-colors"
            aria-label="User Account"
            title="My Account"
          >
            <User className="w-5 h-5" />
          </Link>

          {/* Wishlist */}
          <Link
            href="/account"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-red-600 hover:bg-slate-100/80 transition-colors"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {mounted && totalWishlistCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white shadow-xs">
                {totalWishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Icon & Badge */}
          <button
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-red-600 hover:bg-slate-100/80 transition-colors"
            aria-label="Shopping Cart"
            title="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white shadow-xs">
              {totalCartCount}
            </span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-5 space-y-4 shadow-lg">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by SKU, OEM or Part name..."
              className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-red-600 focus:outline-none"
            />
          </form>

          <nav className="flex flex-col space-y-3 text-base font-semibold text-slate-800">
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-red-600"
            >
              Shop by Category
            </Link>
            <Link
              href="/products?filter=brand"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-red-600"
            >
              Shop by Brand
            </Link>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openVehicleModal();
              }}
              className="flex items-center gap-2 py-1 text-left text-red-600"
            >
              <Car className="w-5 h-5" />
              <span>Select / Change Vehicle</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
