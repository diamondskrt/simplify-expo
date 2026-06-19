import type { ImageFile } from '~/shared/lib';
import type { IAvatarProps } from '~/shared/ui';

import type { GetUserByIdQuery } from '../api';

type Profile = GetUserByIdQuery['currentUser'] | null;

interface UploadAvatarDto {
  userId?: string;
  asset: ImageFile;
}

interface ProfileAvatarProps extends IAvatarProps {
  avatarUrl?: string | null;
}

export type { Profile, UploadAvatarDto, ProfileAvatarProps };
