import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import {
  CreateSubscriptionDocument,
  GetSubscriptionByIdDocument,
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

  const [createSubscription, { loading }] = useMutation(
    CreateSubscriptionDocument,
    {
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
    }
  );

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

  const isPending = loading || isSubmitting || isUploadSubscriptionImagePending;

  const isBtnDisabled = !isDirty || !isValid || isPending;

  const onSubscriptionImageCreate = async (
    imgUrl: CreateSubscriptionFormData['imgUrl']
  ) => {
    if (!isImagePickerAsset(imgUrl)) {
      return null;
    }

    return await uploadSubscriptionImage({
      userId: authUser?.id,
      asset: imgUrl,
    });
  };

  const onSubmit = async (data: CreateSubscriptionFormData) => {
    if (!authUser?.id) return;

    const url = await onSubscriptionImageCreate(data.imgUrl);

    try {
      await createSubscription({
        variables: {
          input: {
            ...data,
            imgUrl: url,
            paymentDate: normalizeDate(data.paymentDate),
            price: normalizePrice(data.price),
            userId: authUser.id,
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
