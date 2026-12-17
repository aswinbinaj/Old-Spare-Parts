import { formatPrice, cleanPriceHtml, getDisplayPrice } from '../../src/utils/currency';

// Simple unit tests for our currency transformations
describe('Currency Utility Tests', () => {
  describe('formatPrice', () => {
    it('formats a number to INR representation', () => {
      const result = formatPrice(15.99);
      expect(result).toBe('₹15.99');
    });

    it('formats whole rupee amounts using Indian numbering', () => {
      const result = formatPrice(149990);
      expect(result).toBe('₹1,49,990');
    });

    it('formats a string containing numeric values', () => {
      const result = formatPrice('24.50');
      expect(result).toBe('₹24.50');
    });

    it('gracefully handles non-numeric strings', () => {
      const result = formatPrice('Price on Request');
      expect(result).toBe('Price on Request');
    });
  });

  describe('cleanPriceHtml', () => {
    it('strips html tags from WooCommerce price elements', () => {
      const html = '<span class="woocommerce-Price-amount amount"><span class="woocommerce-Price-currencySymbol">&#8377;</span>1,250</span>';
      const result = cleanPriceHtml(html);
      expect(result).toBe('₹1,250');
    });

    it('decodes HTML entity symbols correctly', () => {
      expect(cleanPriceHtml('&#8377;1,000')).toBe('₹1,000');
      expect(cleanPriceHtml('&#36;10.00')).toBe('$10.00');
      expect(cleanPriceHtml('&pound;10.00')).toBe('£10.00');
      expect(cleanPriceHtml('&euro;10.00')).toBe('€10.00');
      expect(cleanPriceHtml('&yen;10.00')).toBe('¥10.00');
      expect(cleanPriceHtml('&#8377;1,000&nbsp;')).toBe('₹1,000');
    });
  });

  describe('getDisplayPrice', () => {
    it('detects when an item is not on sale', () => {
      const { price, regularPrice, salePrice, isOnSale } = getDisplayPrice(
        '&#8377;1,000',
        '&#8377;1,000',
        null
      );
      expect(price).toBe('₹1,000');
      expect(regularPrice).toBeNull();
      expect(salePrice).toBeNull();
      expect(isOnSale).toBe(false);
    });

    it('detects when an item is on sale and returns split values', () => {
      const { price, regularPrice, salePrice, isOnSale } = getDisplayPrice(
        '&#8377;800',
        '&#8377;1,000',
        '&#8377;800'
      );
      expect(price).toBe('₹800');
      expect(regularPrice).toBe('₹1,000');
      expect(salePrice).toBe('₹800');
      expect(isOnSale).toBe(true);
    });
  });
});
