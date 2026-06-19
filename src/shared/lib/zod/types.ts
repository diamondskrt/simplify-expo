import type z from 'zod';

import type { imageFileValidationSchema } from './validationSchemas';

type ImageFile = z.infer<typeof imageFileValidationSchema>;

export type { ImageFile };
