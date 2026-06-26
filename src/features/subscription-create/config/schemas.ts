import { SubscriptionSchema } from '~/entities/subscription';

const createSubscriptionSchema = SubscriptionSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  nextBillingDate: true,
});

export { createSubscriptionSchema };
