import z from 'zod';

const imageFileValidationSchema = z.object({
  base64: z.string().min(1, 'File not selected or data missing'),
  fileName: z.string().min(1, 'File name is required'),
  mimeType: z.string().min(1, 'MIME type is required'),
  fileSize: z
    .number()
    .max(5 * 1024 * 1024, 'File size must be less than 5MB')
    .optional(),
});

export { imageFileValidationSchema };
