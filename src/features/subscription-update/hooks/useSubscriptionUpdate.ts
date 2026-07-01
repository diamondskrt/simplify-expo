import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { isNull } from 'es-toolkit/compat';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import type { GetAllSubscriptionsQuery } from '~/entities/subscription';
import {
  GetAllSubscriptionsDocument,
  UpdateSubscriptionDocument,
  useDeleteSubscriptionImage,
  useSubscription,
  useUploadSubscriptionImage,
} from '~/entities/subscription';
import { useHandleError, useImagePicker } from '~/shared/hooks';
import { formatDate, isUrl, normalizeDate, normalizePrice } from '~/shared/lib';

import { updateSubscriptionSchema } from '../config';
import type { UpdateSubscriptionFormData } from '../model';

export function useSubscriptionUpdate() {
  const params = useLocalSearchParams<{ id: string }>();
  const { id: subscriptionId } = params;

  const { subscription } = useSubscription(subscriptionId);

  const router = useRouter();

  const { showErrorToast } = useHandleError();

  const [updateSubscription, { loading: isUpdateSubscriptionLoading }] =
    useMutation(UpdateSubscriptionDocument, {
      update(cache, { data }) {
        if (!data?.updateSubscription) return;

        const existing = cache.readQuery<GetAllSubscriptionsQuery>({
          query: GetAllSubscriptionsDocument,
          variables: {
            options: {
              limit: 10,
            },
          },
        });

        if (!existing) return;

        const newData = existing.getAllSubscriptions.data.map((sub) =>
          sub.id === data.updateSubscription.id ? data.updateSubscription : sub
        );

        cache.writeQuery({
          query: GetAllSubscriptionsDocument,
          variables: {
            options: {
              limit: 10,
            },
          },
          data: {
            getAllSubscriptions: {
              ...existing.getAllSubscriptions,
              data: newData,
            },
          },
        });
      },
    });

  const {
    mutateAsync: uploadSubscriptionImage,
    isPending: isUploadSubscriptionImagePending,
  } = useUploadSubscriptionImage();

  const {
    mutateAsync: deleteSubscriptionImage,
    isPending: isDeleteSubscriptionImagePending,
  } = useDeleteSubscriptionImage();

  const { isImagePickerAsset } = useImagePicker();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<UpdateSubscriptionFormData>({
    resolver: zodResolver(updateSubscriptionSchema),
    values: {
      imgUrl: subscription?.imgUrl,
      title: subscription?.title ?? '',
      description: subscription?.description ?? '',
      price: String(subscription?.price ?? 0.0),
      paymentInterval: subscription?.paymentInterval ?? 'monthly',
      paymentDate: formatDate(subscription?.paymentDate ?? new Date()),
      status: subscription?.status ?? 'active',
    },
    mode: 'onChange',
  });

  const onSubscriptionImageUpdate = async (
    imgUrl: UpdateSubscriptionFormData['imgUrl']
  ) => {
    if (!subscription) return null;

    if (isUrl(imgUrl)) return imgUrl;

    if (isImagePickerAsset(imgUrl)) {
      return await uploadSubscriptionImage({
        userId: subscription.userId,
        asset: imgUrl,
        subscriptionId: subscription.id,
      });
    }

    if (isNull(imgUrl) && subscription.imgUrl) {
      deleteSubscriptionImage({
        userId: subscription.userId,
        imgUrl: subscription.imgUrl,
      });

      return null;
    }

    return null;
  };

  const onSubmit = async (data: UpdateSubscriptionFormData) => {
    if (!subscription?.id) throw new Error('Subscription is not found');

    const url = await onSubscriptionImageUpdate(data.imgUrl);

    try {
      await updateSubscription({
        variables: {
          id: subscription.id,
          input: {
            ...data,
            imgUrl: url,
            paymentDate: normalizeDate(data.paymentDate),
            price: normalizePrice(data.price),
          },
        },
      });

      router.push('/(tabs)/subscription/list');
    } catch (error) {
      showErrorToast({
        toastId: 'subscription-update-error',
        errorMessage: `Error updating subscription: ${(error as Error).message}`,
      });
    }
  };

  const isPending =
    isSubmitting ||
    isUpdateSubscriptionLoading ||
    isUploadSubscriptionImagePending ||
    isDeleteSubscriptionImagePending;

  const isBtnDisabled = !isDirty || !isValid || isPending;

  return {
    control,
    errors,
    isPending,
    isBtnDisabled,
    handleSubmit,
    onSubmit,
  };
}
