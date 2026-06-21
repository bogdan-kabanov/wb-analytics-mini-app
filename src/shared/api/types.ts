import { z } from 'zod';

export const CategoryAmountSchema = z.object({
  category: z.string(),
  amount: z.number(),
  count: z.number(),
});
export type CategoryAmount = z.infer<typeof CategoryAmountSchema>;

export const SalesSummarySchema = z.object({
  totalAmount: z.number(),
  totalCount: z.number(),
  byCategory: z.array(CategoryAmountSchema),
});
export type SalesSummary = z.infer<typeof SalesSummarySchema>;

export const CommissionSchema = z.object({
  percent: z.number(),
  base: z.number(),
  amount: z.number(),
});
export type Commission = z.infer<typeof CommissionSchema>;

export const PaymentSchema = z.object({
  id: z.string(),
  creatorTgId: z.string(),
  amount: z.number(),
  date: z.string(),
  status: z.enum(['accrued', 'paid', 'pending']),
});
export type Payment = z.infer<typeof PaymentSchema>;

export const DashboardSchema = z.object({
  creator: z.object({
    tgId: z.string(),
    name: z.string(),
    daysInTeam: z.number(),
    greeting: z.string(),
  }),
  period: z.object({ from: z.string() }),
  sales: SalesSummarySchema,
  turnover: SalesSummarySchema,
  commission: CommissionSchema,
  payments: z.array(PaymentSchema),
});
export type Dashboard = z.infer<typeof DashboardSchema>;

export const CreatorOverviewSchema = z.object({
  tgId: z.string(),
  name: z.string(),
  status: z.enum(['active', 'pending', 'blocked']),
  daysInTeam: z.number(),
  commissionPercent: z.number(),
  hasWbToken: z.boolean(),
  totalPaid: z.number(),
});
export type CreatorOverview = z.infer<typeof CreatorOverviewSchema>;

export const StockRowSchema = z.object({
  nmId: z.number(),
  article: z.string(),
  category: z.string(),
  warehouse: z.string(),
  quantity: z.number(),
  inWayToClient: z.number(),
});
export type StockRow = z.infer<typeof StockRowSchema>;