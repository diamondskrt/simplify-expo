import type { ImagePickerAsset } from 'expo-image-picker';

import type { IURL } from '~/shared/lib';
import type { IAvatarProps } from '~/shared/ui';

import type { GetUserByIdQuery } from '../api';

type Profile = GetUserByIdQuery['currentUser'] | null;

interface UploadAvatarDto {
  userId?: string;
  asset: ImagePickerAsset;
}

interface DeleteAvatarDto {
  userId?: string;
  avatarUrl: IURL;
}

interface ProfileAvatarProps extends IAvatarProps {
  avatarUrl?: string | null;
}

export type { Profile, UploadAvatarDto, DeleteAvatarDto, ProfileAvatarProps };
