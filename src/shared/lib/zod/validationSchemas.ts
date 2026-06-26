import z from 'zod';

const URLSchema = z.url();

const imagePickerAssetSchema = z.object({
  assetId: z.string().nullable().optional(),
  uri: z.string(),
  width: z.number(),
  height: z.number(),
  fileName: z.string().nullable().optional(),
  fileSize: z.number().nullable().optional(),
  type: z.string().nullable().optional(),
  mimeType: z.string().nullable().optional(),
  base64: z.string().nullable().optional(),
});

const fileUrlSchema = z
  .xor([URLSchema, imagePickerAssetSchema])
  .nullable()
  .optional();

export { URLSchema, fileUrlSchema, imagePickerAssetSchema };
