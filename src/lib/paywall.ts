import { z } from 'zod';

export const SOLANA_WALLET = "CaWAs58xqCb9wVoMZR682qYyANDhLQsuQGQqnVi4sPf9";

export const PaymentStatusSchema = z.object({
  hasPaid: z.boolean(),
  transactionId: z.string().optional(),
});

export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;

/**
 * Logic to check if advanced features should be visible.
 */
export function isFeatureLocked(hasPaid: boolean): boolean {
  return !hasPaid;
}
