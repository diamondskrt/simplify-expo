import z from 'zod';

import { fileUrlSchema } from '~/shared/lib';

const profileUpdateSchema = z.object({
  avatarUrl: fileUrlSchema,
  firstName: z.string().max(15).nullable().optional(),
  lastName: z.string().max(15).nullable().optional(),
});

export { profileUpdateSchema };
