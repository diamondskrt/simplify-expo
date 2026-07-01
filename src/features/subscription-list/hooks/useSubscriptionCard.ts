import { useMutation } from '@apollo/client/react';

import type { ISubscription } from '~/entities/subscription';
import {
  DeleteSubscriptionDocument,
  SUBSCRIPTION_MODEL_NAME,
  useDeleteSubscriptionImage,
} from '~/entities/subscription';
import { useHandleError } from '~/shared/hooks';

export function useSubscriptionCard() {
  const { showErrorToast } = useHandleError();

  const [deleteSubscription, { loading: isDeleteSubscriptionLoading }] =
    useMutation(DeleteSubscriptionDocument, {
      update(cache, { data }) {
        if (!data?.deleteSubscription) return;

        const deletedId = data.deleteSubscription.id;

        cache.modify({
          fields: {
            getAllSubscriptions(existing, { readField }) {
              if (!existing) return existing;

              const existingData = readField<ISubscription[]>('data', existing);
              const existingTotalCount = readField<number>(
                'totalCount',
                existing
              );

              if (!existingData) return existing;

              const filteredData = existingData.filter((sub) => {
                const subId = readField('id', sub);
                return subId !== deletedId;
              });

              return {
                ...existing,
                data: filteredData,
                totalCount: existingTotalCount ? existingTotalCount - 1 : null,
              };
            },
          },
        });

        cache.evict({ id: `${SUBSCRIPTION_MODEL_NAME}:${deletedId}` });
      },
    });

  const {
    mutateAsync: deleteSubscriptionImage,
    isPending: isDeleteSubscriptionImagePending,
  } = useDeleteSubscriptionImage();

  const onDeleteSubscription = async (subscription: ISubscription) => {
    try {
      await deleteSubscription({
        variables: { id: subscription.id },
      });

      if (!subscription.imgUrl) return;

      await deleteSubscriptionImage({
        userId: subscription.userId,
        imgUrl: subscription.imgUrl,
      });
    } catch (error) {
      showErrorToast({
        toastId: 'delete-subscription-error',
        errorMessage: `Error delete subscription: ${(error as Error).message}`,
      });
    }
  };

  const isPending =
    isDeleteSubscriptionLoading || isDeleteSubscriptionImagePending;

  return {
    onDeleteSubscription,
    isPending,
  };
}
