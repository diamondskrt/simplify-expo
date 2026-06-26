import type { ImagePickerAsset } from 'expo-image-picker';
import type z from 'zod';

import type { SubscriptionSchema } from '../config';

type Subscription = z.infer<typeof SubscriptionSchema>;

interface UploadSubscriptionImageDto {
  userId?: string;
  asset: ImagePickerAsset;
}

interface DeleteSubscriptionImageDto {
  userId?: string;
  path: string;
}

export type {
  Subscription,
  UploadSubscriptionImageDto,
  DeleteSubscriptionImageDto,
};
