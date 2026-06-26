import type z from 'zod';

import type { createSubscriptionSchema } from '../config';

type CreateSubscriptionFormData = z.infer<typeof createSubscriptionSchema>;

export type { CreateSubscriptionFormData };
