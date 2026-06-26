import type z from 'zod';

import type { fileUrlSchema, URLSchema } from './validationSchemas';

type IFileUrl = z.infer<typeof fileUrlSchema>;

type IURL = z.infer<typeof URLSchema>;

export type { IFileUrl, IURL };
