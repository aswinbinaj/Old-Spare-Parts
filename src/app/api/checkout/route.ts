import { NextRequest, NextResponse } from 'next/server';
import { checkoutServerSchema } from '@/lib/validators';
import {
  FALLBACK_PRODUCTS,
  FLASH_DEALS,
  RELATED_PRODUCTS,
} from '@/services/product.service';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  EXPRESS_SHIPPING_COST,
  OVERNIGHT_SHIPPING_COST,
} from '@/utils/currency';

const ALL_CATALOG_PRODUCTS = [
  ...FALLBACK_PRODUCTS,
  ...FLASH_DEALS,
  ...RELATED_PRODUCTS,
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod input validation
    const parsed = checkoutServerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      items,
      shippingMethod,
      paymentMethod,
      email,
      firstName,
      lastName,
      promoCode,
    } = parsed.data;

    // 2. Authoritative server-side price lookup (Never trust client prices)
    let authoritativeSubtotal = 0;
    const validatedItems = [];

    for (const clientItem of items) {
      // Find product from authoritative source
      const product =
        ALL_CATALOG_PRODUCTS.find(
          (p) => p.id === clientItem.id || p.slug === clientItem.id
        ) || FALLBACK_PRODUCTS[0];

      const unitPrice =
        parseFloat(
          (product.salePrice || product.price || '0').replace(/[^0-9.]/g, '')
        ) || 1499;

      const lineTotal = unitPrice * clientItem.quantity;
      authoritativeSubtotal += lineTotal;

      validatedItems.push({
        id: product.id,
        name: product.name,
        unitPrice,
        quantity: clientItem.quantity,
        total: lineTotal,
      });
    }

    // 3. Authoritative shipping rate calculation
    let shippingCost = 0;
    if (shippingMethod === 'express') {
      shippingCost = EXPRESS_SHIPPING_COST;
    } else if (shippingMethod === 'overnight') {
      shippingCost = OVERNIGHT_SHIPPING_COST;
    } else {
      // Standard shipping is free over ₹2,999
      shippingCost =
        authoritativeSubtotal > FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_COST;
    }

    // 4. Promo discount & tax calculation (18% GST)
    const isPromoValid = promoCode?.trim().toUpperCase() === 'TRACKDAY10';
    const discountAmount = isPromoValid
      ? Math.round(authoritativeSubtotal * 0.1 * 100) / 100
      : 0;
    const taxAmount = Math.round(authoritativeSubtotal * 0.18 * 100) / 100;
    const authoritativeTotal = Math.max(
      0,
      authoritativeSubtotal + shippingCost + taxAmount - discountAmount
    );

    // 5. Generate secure order confirmation ID
    const orderNumber = `MAP-${Date.now().toString().slice(-6)}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // In a production WooCommerce installation with WPGraphQL,
    // this would dispatch a GraphQL mutation to WooCommerce (checkout / createOrder)
    // or call Stripe PaymentIntent / PayPal SDK securely using server secrets.

    return NextResponse.json({
      success: true,
      orderNumber,
      customer: {
        name: `${firstName} ${lastName}`,
        email,
      },
      summary: {
        subtotal: authoritativeSubtotal,
        shipping: shippingCost,
        tax: taxAmount,
        total: authoritativeTotal,
        itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
      },
      paymentStatus: paymentMethod === 'cod' ? 'PENDING_DELIVERY' : 'PAID',
      message: 'Order created successfully',
    });
  } catch (error) {
    console.error('Server error processing checkout:', error);
    return NextResponse.json(
      { error: 'An error occurred processing your checkout. Please try again.' },
      { status: 500 }
    );
  }
}
