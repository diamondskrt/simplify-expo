import type { ImagePickerAsset } from 'expo-image-picker';

import type { GetSubscriptionByIdQuery } from '../api';

type ISubscription = GetSubscriptionByIdQuery['subscription'];

interface UploadSubscriptionImageDto {
  userId: string;
  asset: ImagePickerAsset;
  subscriptionId: string;
}

interface DeleteSubscriptionImageDto {
  userId: string;
  path: string;
}

export type {
  ISubscription,
  UploadSubscriptionImageDto,
  DeleteSubscriptionImageDto,
};
