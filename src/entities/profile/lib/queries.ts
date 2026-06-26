import { useMutation } from '@tanstack/react-query';

import { profileApi } from '../api';
import type { DeleteAvatarDto, UploadAvatarDto } from '../model';

const useUploadAvatar = () => {
  return useMutation({
    mutationFn: (uploadAvatarDto: UploadAvatarDto) =>
      profileApi.uploadAvatar(uploadAvatarDto),
  });
};

const useDeleteAvatar = () => {
  return useMutation({
    mutationFn: (deleteAvatarDto: DeleteAvatarDto) =>
      profileApi.deleteAvatar(deleteAvatarDto),
  });
};

export { useUploadAvatar, useDeleteAvatar };
