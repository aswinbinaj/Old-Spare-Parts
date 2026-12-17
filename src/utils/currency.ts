export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_COST = 149;
export const EXPRESS_SHIPPING_COST = 399;
export const OVERNIGHT_SHIPPING_COST = 799;

/**
 * Formats a raw number or clean string as a currency value (defaults to INR ₹).
 */
export function formatPrice(
  amount: number | string,
  currency = 'INR',
  locale = 'en-IN'
): string {
  const numericAmount =
    typeof amount === 'string'
      ? parseFloat(amount.replace(/[^0-9.-]+/g, ''))
      : amount;

  if (isNaN(numericAmount)) {
    return typeof amount === 'string' ? amount : '';
  }

  const hasFraction = Math.round(numericAmount * 100) % 100 !== 0;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(numericAmount);
}

/**
 * Strips HTML tags from WooCommerce-generated price HTML and decodes common HTML entities.
 * WPGraphQL often returns price fields like "<span class=\"amount\">&#8377;1,499</span>".
 */
export function cleanPriceHtml(priceHtml: string): string {
  if (!priceHtml) return '';

  return priceHtml
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&#8377;/g, '₹') // Decode INR symbol
    .replace(/&#x20B9;/gi, '₹') // Decode INR hex symbol
    .replace(/&#36;/g, '$')   // Decode USD symbol
    .replace(/&pound;/g, '£') // Decode GBP symbol
    .replace(/&euro;/g, '€')  // Decode EUR symbol
    .replace(/&yen;/g, '¥')   // Decode JPY symbol
    .replace(/&nbsp;/g, ' ')  // Decode non-breaking spaces
    .trim();
}

/**
 * Helper to display prices. If a sale price exists, returns both regular and sale.
 */
export function getDisplayPrice(
  priceHtml?: string | null,
  regularPriceHtml?: string | null,
  salePriceHtml?: string | null
): {
  price: string;
  regularPrice: string | null;
  salePrice: string | null;
  isOnSale: boolean;
} {
  const cleanPrice = cleanPriceHtml(priceHtml || '');
  const cleanRegular = cleanPriceHtml(regularPriceHtml || '');
  const cleanSale = cleanPriceHtml(salePriceHtml || '');
  const isOnSale = !!cleanSale && cleanSale !== cleanRegular;

  return {
    price: cleanPrice,
    regularPrice: isOnSale ? cleanRegular : null,
    salePrice: isOnSale ? cleanSale : null,
    isOnSale,
  };
}
