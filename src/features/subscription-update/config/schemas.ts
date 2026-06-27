import { SubscriptionSchema } from '~/entities/subscription';

const updateSubscriptionSchema = SubscriptionSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  nextBillingDate: true,
});

export { updateSubscriptionSchema };
