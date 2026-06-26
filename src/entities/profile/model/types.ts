import type { ImagePickerAsset } from 'expo-image-picker';

import type { IAvatarProps } from '~/shared/ui';

import type { GetUserByIdQuery } from '../api';

type Profile = GetUserByIdQuery['currentUser'] | null;

interface UploadAvatarDto {
  userId?: string;
  asset: ImagePickerAsset;
}

interface DeleteAvatarDto {
  userId?: string;
  path: string;
}

interface ProfileAvatarProps extends IAvatarProps {
  avatarUrl?: string | null;
}

export type { Profile, UploadAvatarDto, DeleteAvatarDto, ProfileAvatarProps };
