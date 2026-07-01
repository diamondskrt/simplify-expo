import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { isNull } from 'es-toolkit/compat';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import {
  GetUserByIdDocument,
  UpdateUserDocument,
  useDeleteAvatar,
  useProfile,
  useUploadAvatar,
} from '~/entities/profile';
import { useAuth } from '~/shared/api';
import { useHandleError, useImagePicker } from '~/shared/hooks';
import { isUrl } from '~/shared/lib';

import { PROFILE_AVATAR_URL_ACTION, profileUpdateSchema } from '../config';
import type { ProfileUpdateFormData } from '../model';

export function useProfileUpdate() {
  const { showOnboardingMessage } = useLocalSearchParams();

  const router = useRouter();

  const { showErrorToast } = useHandleError();

  const handleCloseOnboardingMessage = () => {
    router.setParams({
      showOnboardingMessage: undefined,
    });
  };

  const { authUser } = useAuth();
  const { profile } = useProfile();

  const [updateUser, { loading: isUpdateUserLoading }] = useMutation(
    UpdateUserDocument,
    {
      update(cache, { data }) {
        if (!data?.updateUser) return;

        cache.writeQuery({
          query: GetUserByIdDocument,
          data: {
            currentUser: data.updateUser,
          },
        });
      },
    }
  );

  const { mutateAsync: uploadAvatar, isPending: isUploadAvatarPending } =
    useUploadAvatar();

  const { mutateAsync: deleteAvatar, isPending: isDeleteAvatarPending } =
    useDeleteAvatar();

  const { onProfileImageSelect, isImagePickerAsset } = useImagePicker();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<ProfileUpdateFormData>({
    resolver: zodResolver(profileUpdateSchema),
    values: {
      avatarUrl: profile?.avatarUrl,
      firstName: profile?.firstName,
      lastName: profile?.lastName,
    },
    mode: 'onChange',
  });

  const onAvatarUpdate = async (
    avatarUrl: ProfileUpdateFormData['avatarUrl']
  ) => {
    if (!profile) return null;

    if (isUrl(avatarUrl)) return avatarUrl;

    if (isImagePickerAsset(avatarUrl)) {
      return await uploadAvatar({
        userId: profile.id,
        asset: avatarUrl,
      });
    }

    if (isNull(avatarUrl) && profile.avatarUrl) {
      await deleteAvatar({ userId: profile.id, avatarUrl: profile.avatarUrl });
      return null;
    }

    return null;
  };

  const onSubmit = async (data: ProfileUpdateFormData) => {
    try {
      const url = await onAvatarUpdate(data.avatarUrl);

      await updateUser({
        variables: {
          input: {
            ...data,
            avatarUrl: url,
          },
        },
      });
    } catch (error) {
      showErrorToast({
        toastId: 'profile-update-error',
        errorMessage: `Error updating profile: ${(error as Error).message}`,
      });
    }
  };

  const handleImageSelect = async (
    value: PROFILE_AVATAR_URL_ACTION,
    callback: (url: ProfileUpdateFormData['avatarUrl']) => void
  ) => {
    try {
      if (value === PROFILE_AVATAR_URL_ACTION.UPLOAD) {
        const result = await onProfileImageSelect();
        if (!result?.assets?.[0]) return;

        callback(result?.assets?.[0]);
      }
      if (value === PROFILE_AVATAR_URL_ACTION.REMOVE) {
        callback(null);
      }
    } catch (error) {
      showErrorToast({
        toastId: 'profile-update-error',
        errorMessage: `Error updating profile image: ${(error as Error).message}`,
      });
    }
  };

  const isPending =
    isSubmitting ||
    isUpdateUserLoading ||
    isUploadAvatarPending ||
    isDeleteAvatarPending;

  const isBtnDisabled = !isDirty || !isValid || isPending;

  return {
    authUser,
    control,
    errors,
    isPending,
    isBtnDisabled,
    showOnboardingMessage,
    handleCloseOnboardingMessage,
    handleImageSelect,
    handleSubmit,
    onSubmit,
  };
}
