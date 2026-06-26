import type { ImagePickerAsset } from 'expo-image-picker';

import type { IFileUrl } from '~/shared/lib';

interface FileUploaderProps {
  file?: IFileUrl;
  onSelectFile?: (file: ImagePickerAsset | null) => void;
  placeholder?: string;
  alt?: string;
}

export type { FileUploaderProps };
