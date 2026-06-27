import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import type { GetAllSubscriptionsQuery } from '~/entities/subscription';
import {
  CreateSubscriptionDocument,
  GetAllSubscriptionsDocument,
  GetSubscriptionByIdDocument,
  UpdateSubscriptionDocument,
  useUploadSubscriptionImage,
} from '~/entities/subscription';
import { useAuth } from '~/shared/api';
import { useImagePicker } from '~/shared/hooks';
import { normalizeDate, normalizePrice } from '~/shared/lib';

import { createSubscriptionSchema, defaultValues } from '../config';
import type { CreateSubscriptionFormData } from '../model';

export function useSubscriptionCreate() {
  const { authUser } = useAuth();

  const router = useRouter();

  const [createSubscription, { loading: isCreateSubscriptionLoading }] =
    useMutation(CreateSubscriptionDocument, {
      update(cache, { data }) {
        if (data?.createSubscription) {
          cache.writeQuery({
            query: GetSubscriptionByIdDocument,
            data: {
              subscription: data.createSubscription,
            },
          });
        }
      },
    });

  const [updateSubscription, { loading: isUpdateSubscriptionLoading }] =
    useMutation(UpdateSubscriptionDocument, {
      update(cache, { data }) {
        if (!data?.updateSubscription) return;

        const existing = cache.readQuery<GetAllSubscriptionsQuery>({
          query: GetAllSubscriptionsDocument,
        });

        if (!existing) return;

        cache.writeQuery({
          query: GetAllSubscriptionsDocument,
          data: {
            getAllSubscriptions: {
              data: existing.getAllSubscriptions.data.map((sub) =>
                sub.id === data.updateSubscription.id
                  ? data.updateSubscription
                  : sub
              ),
              nextCursor: existing.getAllSubscriptions.nextCursor,
              hasNextPage: existing.getAllSubscriptions.hasNextPage,
              totalCount: existing.getAllSubscriptions.totalCount,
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

  const isPending =
    isCreateSubscriptionLoading ||
    isUpdateSubscriptionLoading ||
    isSubmitting ||
    isUploadSubscriptionImagePending;

  const isBtnDisabled = !isDirty || !isValid || isPending;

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
      console.error(error);
    }
  };

  return {
    control,
    errors,
    isPending,
    isBtnDisabled,
    handleSubmit,
    onSubmit,
  };
}
