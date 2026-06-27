import type z from 'zod';

import type { updateSubscriptionSchema } from '../config';

type UpdateSubscriptionFormData = z.infer<typeof updateSubscriptionSchema>;

export type { UpdateSubscriptionFormData };
