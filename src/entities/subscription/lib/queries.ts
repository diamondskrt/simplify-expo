import { useMutation } from '@tanstack/react-query';

import { subscriptionApi } from '../api';
import type {
  DeleteSubscriptionImageDto,
  UploadSubscriptionImageDto,
} from '../model';

const useUploadSubscriptionImage = () => {
  return useMutation({
    mutationFn: (uploadSubscriptionImageDto: UploadSubscriptionImageDto) =>
      subscriptionApi.uploadSubscriptionImage(uploadSubscriptionImageDto),
  });
};

const useDeleteSubscriptionImage = () => {
  return useMutation({
    mutationFn: (deleteSubscriptionImageDto: DeleteSubscriptionImageDto) =>
      subscriptionApi.deleteSubscriptionImage(deleteSubscriptionImageDto),
  });
};

export { useUploadSubscriptionImage, useDeleteSubscriptionImage };
