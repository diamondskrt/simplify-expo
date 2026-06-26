import { type IURL, URLSchema } from './zod';

const isUrl = (url: unknown): url is IURL => URLSchema.safeParse(url).success;

export { isUrl };
