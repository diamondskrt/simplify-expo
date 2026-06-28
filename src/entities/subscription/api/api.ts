import { decode } from 'base64-arraybuffer';
import z from 'zod';

import { storageApi } from '~/shared/api';
import { imagePickerAssetSchema } from '~/shared/lib';

import type {
  DeleteSubscriptionImageDto,
  UploadSubscriptionImageDto,
} from '../model';

const subscriptionApi = {
  async uploadSubscriptionImage({
    userId,
    asset,
    subscriptionId,
  }: UploadSubscriptionImageDto): Promise<string> {
    if (!userId) throw new Error('userId is not defined');
    if (!asset.base64) throw new Error('asset base64 is not defined');

    const result = imagePickerAssetSchema.safeParse(asset);
    if (result.error) throw new Error(z.prettifyError(result.error));

    const path = `private/${userId}/subscriptions/${subscriptionId}`;
    const fullPath = `${path}/${asset.fileName}`;

    const fileList = await storageApi.getFileList(path);

    if (fileList && fileList.length > 0) {
      await storageApi.deleteFile(
        fileList.map((file) => `${path}/${file.name}`)
      );
    }

    const file = decode(asset.base64);
    await storageApi.uploadFile({
      path: fullPath,
      file,
      contentType: asset.mimeType,
    });
    return storageApi.getPublicUrl(fullPath);
  },

  async deleteSubscriptionImage({
    userId,
    imgUrl,
  }: DeleteSubscriptionImageDto) {
    if (!userId) throw new Error('userId is not defined');

    if (!imgUrl) throw new Error('imgUrl is not defined');

    const path = imgUrl.substring(imgUrl.indexOf('private/'));

    await storageApi.deleteFile([path]);
  },
};

export { subscriptionApi };
