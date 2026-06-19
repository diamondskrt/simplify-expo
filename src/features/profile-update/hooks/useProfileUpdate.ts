import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  launchImageLibraryAsync,
  requestMediaLibraryPermissionsAsync,
} from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { Alert } from 'react-native';

import {
  GetUserByIdDocument,
  UpdateUserDocument,
  useDeleteAvatar,
  useProfile,
  useUploadAvatar,
} from '~/entities/profile';
import { useAuth } from '~/shared/api';
import type { ImageFile } from '~/shared/lib';

import { PROFILE_AVATAR_URL_ACTION, profileUpdateSchema } from '../config';
import type { ProfileUpdateFormData } from '../model';

export function useProfileUpdate() {
  const { showOnboardingMessage } = useLocalSearchParams();

  const router = useRouter();

  const handleCloseOnboardingMessage = () => {
    router.setParams({
      showOnboardingMessage: undefined,
    });
  };

  const { authUser } = useAuth();
  const { profile } = useProfile();

  const [updateUser, { loading }] = useMutation(UpdateUserDocument, {
    update(cache, { data }) {
      if (data?.updateUser) {
        cache.writeQuery({
          query: GetUserByIdDocument,
          data: {
            currentUser: data.updateUser,
          },
        });
      }
    },
  });

  const { mutateAsync: uploadAvatar, isPending: isUploadAvatarPending } =
    useUploadAvatar();

  const { mutateAsync: deleteAvatar, isPending: isDeleteAvatarPending } =
    useDeleteAvatar();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<ProfileUpdateFormData>({
    resolver: zodResolver(profileUpdateSchema),
    values: {
      firstName: profile?.firstName,
      lastName: profile?.lastName,
    },
    mode: 'onChange',
  });

  const isPending =
    loading || isSubmitting || isUploadAvatarPending || isDeleteAvatarPending;

  const isBtnDisabled = !isDirty || !isValid || isPending;

  const onSubmit = async (data: ProfileUpdateFormData) => {
    try {
      await updateUser({
        variables: {
          input: data,
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  const onProfileImageSelect = async () => {
    const permissionResult = await requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        'Permission required',
        'Permission to access the media library is required.'
      );
      return;
    }

    const result = await launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      const url = await uploadAvatar({
        userId: profile?.id,
        asset: result.assets[0] as ImageFile,
      });
      return url;
    }
  };

  const onProfileImageRemove = async () => {
    await deleteAvatar(profile?.id);
  };

  const handleImageSelect = async (value: PROFILE_AVATAR_URL_ACTION) => {
    try {
      if (value === PROFILE_AVATAR_URL_ACTION.UPLOAD) {
        const url = await onProfileImageSelect();
        await updateUser({
          variables: {
            input: {
              avatarUrl: url,
            },
          },
        });
      }
      if (value === PROFILE_AVATAR_URL_ACTION.REMOVE) {
        await onProfileImageRemove();
        await updateUser({
          variables: {
            input: {
              avatarUrl: null,
            },
          },
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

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
