import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import type { GetAllSubscriptionsQuery } from '~/entities/subscription';
import {
  CreateSubscriptionDocument,
  GetAllSubscriptionsDocument,
  UpdateSubscriptionDocument,
  useUploadSubscriptionImage,
} from '~/entities/subscription';
import { useAuth } from '~/shared/api';
import { useHandleError, useImagePicker } from '~/shared/hooks';
import { normalizeDate, normalizePrice } from '~/shared/lib';

import { createSubscriptionSchema, defaultValues } from '../config';
import type { CreateSubscriptionFormData } from '../model';

export function useSubscriptionCreate() {
  const { authUser } = useAuth();

  const router = useRouter();

  const { showErrorToast } = useHandleError();

  const [createSubscription, { loading: isCreateSubscriptionLoading }] =
    useMutation(CreateSubscriptionDocument, {
      update(cache, { data }) {
        if (!data?.createSubscription) return;

        const existing = cache.readQuery<GetAllSubscriptionsQuery>({
          query: GetAllSubscriptionsDocument,
          variables: {
            options: {
              limit: 10,
            },
          },
        });

        if (!existing) return;

        const newData = [
          data.createSubscription,
          ...existing.getAllSubscriptions.data,
        ];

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

  const { isImagePickerAsset } = useImagePicker();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
    reset,
  } = useForm<CreateSubscriptionFormData>({
    resolver: zodResolver(createSubscriptionSchema),
    defaultValues,
    mode: 'onChange',
  });

  const onSubscriptionImageCreate = async ({
    imgUrl,
    subscriptionId,
  }: {
    imgUrl: CreateSubscriptionFormData['imgUrl'];
    subscriptionId: string;
  }) => {
    if (!isImagePickerAsset(imgUrl) || !authUser) {
      return null;
    }

    return await uploadSubscriptionImage({
      userId: authUser.id,
      asset: imgUrl,
      subscriptionId,
    });
  };

  const onSubmit = async (data: CreateSubscriptionFormData) => {
    try {
      const res = await createSubscription({
        variables: {
          input: {
            ...data,
            imgUrl: null,
            paymentDate: normalizeDate(data.paymentDate),
            price: normalizePrice(data.price),
          },
        },
      });

      const subscriptionId = res.data?.createSubscription.id;

      if (!subscriptionId) throw new Error('Subscription is not found');

      const url = await onSubscriptionImageCreate({
        subscriptionId,
        imgUrl: data.imgUrl,
      });

      await updateSubscription({
        variables: {
          id: subscriptionId,
          input: {
            imgUrl: url,
          },
        },
      });

      reset(defaultValues);

      router.push('/(tabs)/subscription/list');
    } catch (error) {
      showErrorToast({
        toastId: 'subscription-create-error',
        errorMessage: `Error creating subscription: ${(error as Error).message}`,
      });
    }
  };

  const isPending =
    isSubmitting ||
    isCreateSubscriptionLoading ||
    isUpdateSubscriptionLoading ||
    isUploadSubscriptionImagePending;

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
