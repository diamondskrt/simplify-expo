import type z from 'zod';

import type { profileUpdateSchema } from '../config';

type ProfileUpdateFormData = z.infer<typeof profileUpdateSchema>;

export type { ProfileUpdateFormData };
