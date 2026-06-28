import type { ImagePickerAsset } from 'expo-image-picker';

import type { IURL } from '~/shared/lib';

import type { GetSubscriptionByIdQuery } from '../api';

type ISubscription = GetSubscriptionByIdQuery['subscription'];

interface UploadSubscriptionImageDto {
  userId: string;
  asset: ImagePickerAsset;
  subscriptionId: string;
}

interface DeleteSubscriptionImageDto {
  userId: string;
  imgUrl: IURL;
}

export type {
  ISubscription,
  UploadSubscriptionImageDto,
  DeleteSubscriptionImageDto,
};
