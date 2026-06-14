import { useMutation } from '@tanstack/react-query';

import { profileApi } from '../api';
import type { UploadAvatarDto } from '../model';

const useUploadAvatar = () => {
  return useMutation({
    mutationFn: (uploadAvatarDto: UploadAvatarDto) =>
      profileApi.uploadAvatar(uploadAvatarDto),
  });
};

const useDeleteAvatar = () => {
  return useMutation({
    mutationFn: (userId?: string) => profileApi.deleteAvatar(userId),
  });
};

export { useUploadAvatar, useDeleteAvatar };
