import { z } from 'zod';

export const checkoutFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  address: z.string().min(5, 'Street address is required'),
  apartment: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State or province is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
  shippingMethod: z.enum(['standard', 'express', 'overnight']),
  paymentMethod: z.enum(['credit-card', 'paypal', 'cod']),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
  vehicleYear: z.string().optional(),
  vehicleMake: z.string().optional(),
  vehicleModel: z.string().optional(),
  promoCode: z.string().max(32).optional(),
  notes: z.string().max(500).optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export const checkoutServerSchema = checkoutFormSchema.extend({
  items: z.array(
    z.object({
      id: z.string(),
      productId: z.string(),
      quantity: z.number().int().positive(),
    })
  ).min(1, 'Cart cannot be empty'),
});

export type CheckoutServerPayload = z.infer<typeof checkoutServerSchema>;
