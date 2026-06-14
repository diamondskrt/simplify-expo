import z from 'zod';

const profileUpdateSchema = z.object({
  firstName: z.string().max(15).nullable().optional(),
  lastName: z.string().max(15).nullable().optional(),
});

export { profileUpdateSchema };
