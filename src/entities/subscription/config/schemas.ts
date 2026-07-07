import { isValid, parse, startOfDay, subYears } from 'date-fns';
import { z } from 'zod';

import { fileUrlSchema, normalizePrice } from '~/shared/lib';

const TITLE_MIN_LENGTH = 1;
const TITLE_MAX_LENGTH = 100;
const DESCRIPTION_MIN_LENGTH = 1;
const DESCRIPTION_MAX_LENGTH = 500;
const PRICE_MIN = 0.01;
const PRICE_MAX = 9999.99;

const PAYMENT_INTERVALS = ['daily', 'weekly', 'monthly', 'yearly'] as const;
const SUBSCRIPTION_STATUSES = [
  'active',
  'paused',
  'canceled',
  'expired',
] as const;
const SORT_BY = ['createdAt', 'title', 'price'] as const;

const titleSchema = z
  .string()
  .min(TITLE_MIN_LENGTH, {
    message: `Title is required`,
  })
  .max(TITLE_MAX_LENGTH, {
    message: `Title must be at most ${TITLE_MAX_LENGTH} characters`,
  });

const descriptionSchema = z
  .string()
  .min(DESCRIPTION_MIN_LENGTH, {
    message: `Description is required`,
  })
  .max(DESCRIPTION_MAX_LENGTH, {
    message: `Description must be at most ${DESCRIPTION_MAX_LENGTH} characters`,
  });

const priceSchema = z
  .number()
  .positive({ message: 'Price must be positive' })
  .min(PRICE_MIN, { message: `Price must be at least ${PRICE_MIN}` })
  .max(PRICE_MAX, { message: `Price must be at most ${PRICE_MAX}` })
  .multipleOf(0.01, { message: 'Price must have at most 2 decimal places' });

const isValidPrice = (priceStr: string) => {
  return priceSchema.safeParse(normalizePrice(priceStr)).success;
};

const PAYMENT_INTERVALSchema = z.enum(PAYMENT_INTERVALS);

const statusSchema = z.enum(SUBSCRIPTION_STATUSES);

const isValidDate = (dateStr: string) => {
  const parsedDate = parse(dateStr, 'yyyy/MM/dd', new Date());
  if (!isValid(parsedDate)) return false;
  const now = new Date();
  const oneYearAgo = startOfDay(subYears(now, 1));

  return parsedDate >= oneYearAgo && parsedDate <= now;
};

const SubscriptionSchema = z.object({
  id: z.uuid({ message: 'Invalid UUID format' }),
  userId: z.uuid({ message: 'Invalid UUID format' }),
  imgUrl: fileUrlSchema,
  title: titleSchema,
  description: descriptionSchema,
  price: z.string().refine(isValidPrice, {
    message: 'Price must be between 0.01 and 9999.99',
  }),
  paymentInterval: PAYMENT_INTERVALSchema,
  paymentDate: z.string().refine(isValidDate, {
    message: 'Payment date must be today or within the last year.',
  }),
  nextBillingDate: z.date(),
  status: statusSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export {
  PAYMENT_INTERVALS,
  SUBSCRIPTION_STATUSES,
  SORT_BY,
  SubscriptionSchema,
};
