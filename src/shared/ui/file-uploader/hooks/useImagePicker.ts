import type { ImagePickerAsset, ImagePickerOptions } from 'expo-image-picker';
import {
  launchImageLibraryAsync,
  requestMediaLibraryPermissionsAsync,
} from 'expo-image-picker';
import { Alert } from 'react-native';

import { imagePickerAssetSchema } from '~/shared/lib';

const defaultOptions: ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0,
  base64: true,
};

export function useImagePicker(options?: ImagePickerOptions) {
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
      ...defaultOptions,
      ...options,
    });

    return result;
  };

  function isImagePickerAsset(value: unknown): value is ImagePickerAsset {
    return imagePickerAssetSchema.safeParse(value).success;
  }

  return {
    onProfileImageSelect,
    isImagePickerAsset,
  };
}
