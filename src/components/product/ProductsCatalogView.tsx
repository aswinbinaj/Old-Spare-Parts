'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Filter,
  X,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Search,
  Car,
} from 'lucide-react';
import { Product } from '@/types/product';
import { ProductCard } from './ProductCard';
import { useVehicleStore } from '@/store/vehicle.store';
import { useUIStore } from '@/store/ui.store';

interface ProductsCatalogViewProps {
  initialProducts: Product[];
  defaultCategory?: string;
}

interface CatalogInnerProps {
  initialProducts: Product[];
  initialCategory: string;
  initialSearch: string;
  initialDeals: boolean;
}

const CATEGORY_TABS = [
  { name: 'All Parts', slug: 'all' },
  { name: 'Braking System', slug: 'brakes' },
  { name: 'Engine Components', slug: 'engine' },
  { name: 'Suspension', slug: 'suspension' },
  { name: 'Lighting', slug: 'lighting' },
];

const PRICE_PRESETS = [
  { label: 'Any Price', min: '', max: '' },
  { label: 'Under ₹5,000', min: '', max: '5000' },
  { label: '₹5,000 – ₹25,000', min: '5000', max: '25000' },
  { label: '₹25,000+', min: '25000', max: '' },
];

const ITEMS_PER_PAGE = 12;

function matchesCategory(product: Product, categorySlug: string): boolean {
  if (categorySlug === 'all') return true;
  const slugLower = categorySlug.toLowerCase();
  const hasCategory = product.productCategories?.some(
    (c) =>
      c.slug.toLowerCase().includes(slugLower) ||
      c.name.toLowerCase().includes(slugLower)
  );
  if (hasCategory) return true;

  if (slugLower === 'brakes') {
    const n = product.name.toLowerCase();
    return (
      n.includes('brake') ||
      n.includes('rotor') ||
      n.includes('caliper') ||
      n.includes('pad')
    );
  }
  return false;
}

function getNumericPrice(product: Product): number {
  return (
    parseFloat(
      (product.salePrice || product.price || '0').replace(/[^0-9.]/g, '')
    ) || 0
  );
}

export function ProductsCatalogView({
  initialProducts,
  defaultCategory,
}: ProductsCatalogViewProps) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category');
  const urlSearch = searchParams.get('search') || '';
  const urlDeals = searchParams.get('deals') === 'true';
  const paramsKey = `${defaultCategory || ''}|${urlCategory || ''}|${urlSearch}|${urlDeals}`;

  return (
    <ProductsCatalogInner
      key={paramsKey}
      initialProducts={initialProducts}
      initialCategory={defaultCategory || urlCategory || 'all'}
      initialSearch={urlSearch}
      initialDeals={urlDeals}
    />
  );
}

function ProductsCatalogInner({
  initialProducts,
  initialCategory,
  initialSearch,
  initialDeals,
}: CatalogInnerProps) {
  const { currentVehicle } = useVehicleStore();
  const { openVehicleModal } = useUIStore();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [dealsOnly, setDealsOnly] = useState(initialDeals);
  const [sortBy, setSortBy] = useState('recommended');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort();
  }, [initialProducts]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tab of CATEGORY_TABS) {
      counts[tab.slug] = initialProducts.filter((p) =>
        matchesCategory(p, tab.slug)
      ).length;
    }
    return counts;
  }, [initialProducts]);

  const selectCategory = (slug: string) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
  };

  const updateSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setCurrentPage(1);
  };

  const handlePricePreset = (min: string, max: string) => {
    setMinPrice(min);
    setMaxPrice(max);
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const min = minPrice !== '' ? parseFloat(minPrice) : null;
    const max = maxPrice !== '' ? parseFloat(maxPrice) : null;

    return initialProducts.filter((product) => {
      if (!matchesCategory(product, selectedCategory)) return false;

      if (query) {
        const haystack = [
          product.name,
          product.brand,
          product.sku,
          product.oem,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (
        selectedBrands.length > 0 &&
        (!product.brand || !selectedBrands.includes(product.brand))
      ) {
        return false;
      }

      if (inStockOnly && product.stockStatus === 'OUT_OF_STOCK') {
        return false;
      }

      if (dealsOnly) {
        const isSale =
          Boolean(product.salePrice) &&
          Boolean(product.regularPrice) &&
          product.salePrice !== product.regularPrice;
        if (!isSale && !product.isFlashDeal && !product.discountPercentage) {
          return false;
        }
      }

      const numPrice = getNumericPrice(product);
      if (min !== null && !Number.isNaN(min) && numPrice < min) return false;
      if (max !== null && !Number.isNaN(max) && numPrice > max) return false;

      return true;
    });
  }, [
    initialProducts,
    selectedCategory,
    searchQuery,
    selectedBrands,
    inStockOnly,
    dealsOnly,
    minPrice,
    maxPrice,
  ]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-low') {
      list.sort((a, b) => getNumericPrice(a) - getNumericPrice(b));
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => getNumericPrice(b) - getNumericPrice(a));
    } else if (sortBy === 'rating') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return list;
  }, [filteredProducts, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = sortedProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    selectedBrands.length +
    (inStockOnly ? 1 : 0) +
    (dealsOnly ? 1 : 0) +
    (minPrice !== '' || maxPrice !== '' ? 1 : 0);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedBrands([]);
    setInStockOnly(false);
    setDealsOnly(false);
    setMinPrice('');
    setMaxPrice('');
    setCurrentPage(1);
  };

  const activeCategoryLabel =
    CATEGORY_TABS.find((c) => c.slug === selectedCategory)?.name || 'Shop Parts';

  const filterSections = (
    <div className="space-y-6">
      {/* Brand Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Brand
          </h3>
          {selectedBrands.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedBrands([]);
                setCurrentPage(1);
              }}
              className="text-xs font-semibold text-red-600 hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {availableBrands.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrand(brand)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  checked
                    ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 pt-5 border-t border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Price Range
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {PRICE_PRESETS.map((preset) => {
            const isSelected =
              minPrice === preset.min && maxPrice === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePricePreset(preset.min, preset.max)}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold text-center transition-all border ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              ₹
            </span>
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full h-10 rounded-lg border border-slate-200 bg-white py-1.5 pl-6 pr-2 text-xs font-semibold text-slate-900 focus:border-red-600 focus:outline-none"
              placeholder="Min"
            />
          </div>
          <span className="text-xs text-slate-400">–</span>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              ₹
            </span>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full h-10 rounded-lg border border-slate-200 bg-white py-1.5 pl-6 pr-2 text-xs font-semibold text-slate-900 focus:border-red-600 focus:outline-none"
              placeholder="Max"
            />
          </div>
        </div>
      </div>

      {/* Availability & Deals */}
      <div className="space-y-4 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-slate-900 block">
              In Stock Only
            </span>
            <span className="text-xs text-slate-500">Ready to ship today</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={inStockOnly}
            onClick={() => {
              setInStockOnly(!inStockOnly);
              setCurrentPage(1);
            }}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
              inStockOnly ? 'bg-red-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ${
                inStockOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-slate-900 block">
              On Sale
            </span>
            <span className="text-xs text-slate-500">Discounted items</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={dealsOnly}
            onClick={() => {
              setDealsOnly(!dealsOnly);
              setCurrentPage(1);
            }}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
              dealsOnly ? 'bg-red-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ${
                dealsOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* 1. COMPACT SHOP HEADER WITH GARAGE FITMENT PILL */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {activeCategoryLabel}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Showing <strong className="text-slate-900">{sortedProducts.length}</strong>{' '}
            {sortedProducts.length === 1 ? 'part' : 'parts'}
          </p>
        </div>

        <button
          type="button"
          onClick={openVehicleModal}
          className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-left hover:border-slate-300 hover:bg-white transition-colors self-start md:self-auto"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
            <Car className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Your Vehicle
            </span>
            <span className="block text-xs sm:text-sm font-bold text-slate-900 truncate">
              {currentVehicle
                ? `${currentVehicle.year} ${currentVehicle.make} ${currentVehicle.model}`
                : 'Select your vehicle'}
            </span>
          </div>
          <span className="ml-2 text-xs font-bold text-red-600 shrink-0">
            Change
          </span>
        </button>
      </div>

      {/* 2. SIMPLE CATEGORY TABS */}
      <div className="py-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 min-w-max">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => selectCategory(tab.slug)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <span>{tab.name}</span>
                <span
                  className={`text-xs font-bold ${
                    isActive ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {categoryCounts[tab.slug] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. SEARCH + SORT + VIEW TOOLBAR */}
      <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => updateSearch(e.target.value)}
            placeholder="Filter by part name, brand, or SKU..."
            className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-9 text-sm text-slate-900 placeholder-slate-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => updateSearch('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5">
          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            <Filter className="w-4 h-4 text-red-600" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Grid / List Toggle */}
          <div className="hidden sm:flex items-center rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-400 hover:text-slate-800'
              }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-400 hover:text-slate-800'
              }`}
              title="List View"
              aria-label="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Sort Select */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-800 focus:border-red-600 focus:outline-none cursor-pointer"
          >
            <option value="recommended">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* 4. ACTIVE FILTER CHIPS (SHOWN ONLY WHEN APPLIED) */}
      {activeFiltersCount > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => selectCategory('all')}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              <span>{activeCategoryLabel}</span>
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
          )}

          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => updateSearch('')}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
          )}

          {selectedBrands.map((brand) => (
            <button
              type="button"
              key={brand}
              onClick={() => toggleBrand(brand)}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              <span>{brand}</span>
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
          ))}

          {(minPrice !== '' || maxPrice !== '') && (
            <button
              type="button"
              onClick={() => handlePricePreset('', '')}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              <span>
                ₹{minPrice || '0'} – {maxPrice ? `₹${maxPrice}` : 'Any'}
              </span>
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
          )}

          {inStockOnly && (
            <button
              type="button"
              onClick={() => {
                setInStockOnly(false);
                setCurrentPage(1);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <span>In Stock</span>
              <X className="w-3.5 h-3.5 text-emerald-600" />
            </button>
          )}

          {dealsOnly && (
            <button
              type="button"
              onClick={() => {
                setDealsOnly(false);
                setCurrentPage(1);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <span>On Sale</span>
              <X className="w-3.5 h-3.5 text-red-600" />
            </button>
          )}

          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-bold text-red-600 hover:text-red-700 ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* 5. MAIN LAYOUT: CLEAN SIDEBAR + PRODUCT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <aside className="hidden lg:block rounded-2xl border border-slate-200/90 bg-white p-5 sticky top-24">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-red-600" />
              <h2 className="text-sm font-bold text-slate-900">Filters</h2>
            </div>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-bold text-red-600 hover:text-red-700"
              >
                Reset
              </button>
            )}
          </div>
          {filterSections}
        </aside>

        <main className="lg:col-span-3">
          {paginatedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 py-16 px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 mb-3">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                No matching parts found
              </h3>
              <p className="mt-1 text-sm text-slate-500 max-w-sm">
                Try clearing your active filters or searching with a different keyword.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="catalog"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="list"
                />
              ))}
            </div>
          )}

          {/* Pagination (only displayed when needed) */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCurrentPage(num)}
                  className={`h-10 w-10 rounded-xl text-sm font-bold transition-colors ${
                    safePage === num
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div className="w-screen max-w-sm bg-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-red-600" />
                  <h2 className="text-base font-bold text-slate-900">Filters</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">{filterSections}</div>

              <div className="p-4 border-t border-slate-200 bg-slate-50 flex gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-800 hover:bg-slate-100"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3 px-4 rounded-xl bg-red-600 text-sm font-bold text-white hover:bg-red-700"
                >
                  View {sortedProducts.length} Parts
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
