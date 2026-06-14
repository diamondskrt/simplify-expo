import { decode } from 'base64-arraybuffer';
import z from 'zod';

import { storageApi } from '~/shared/api';
import { imageFileValidationSchema } from '~/shared/lib';

import type { UploadAvatarDto } from '../model';

const bucket = 'simplify';

const profileApi = {
  async uploadAvatar({ userId, asset }: UploadAvatarDto): Promise<string> {
    if (!userId) throw new Error('userId is not defined');

    const result = imageFileValidationSchema.safeParse(asset);
    if (result.error) throw new Error(z.prettifyError(result.error));

    const path = `private/${userId}/avatars`;
    const fullPath = `${path}/${asset.fileName}`;

    const fileList = await storageApi.getFileList({ bucket, path });

    if (fileList && fileList.length > 0) {
      await storageApi.deleteFile({
        bucket,
        paths: fileList.map((file) => `${path}/${file.name}`),
      });
    }

    const file = decode(asset.base64);
    await storageApi.uploadFile({
      bucket,
      path: fullPath,
      file,
      contentType: asset.mimeType,
    });
    return storageApi.getPublicUrl({ bucket, path: fullPath });
  },

  async deleteAvatar(userId?: string) {
    if (!userId) throw new Error('userId is not defined');

    const path = `private/${userId}/avatars`;

    const fileList = await storageApi.getFileList({ bucket, path });

    if (fileList && fileList.length > 0) {
      await storageApi.deleteFile({
        bucket,
        paths: fileList.map((file) => `${path}/${file.name}`),
      });
    }
  },
};

export { profileApi };
