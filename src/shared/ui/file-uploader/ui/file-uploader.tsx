import { TrashIcon } from 'lucide-react-native';
import React from 'react';

import { useImagePicker } from '~/shared/hooks';

import { PressableIcon } from '../../icon';
import { Image } from '../../image';
import { Pressable } from '../../pressable';
import { Text } from '../../text';
import { View } from '../../view';
import type { FileUploaderProps } from '../model';

const FileUploader = React.forwardRef<
  React.ComponentRef<typeof View>,
  FileUploaderProps
>(function FileUploader(
  { file, onSelectFile, placeholder, alt, ...props },
  ref
) {
  const { onProfileImageSelect } = useImagePicker();

  const onImageSelect = async () => {
    const result = await onProfileImageSelect();
    if (!result?.assets?.[0]) return;
    onSelectFile?.(result?.assets?.[0]);
  };

  return (
    <View
      className="aspect-video items-center justify-center overflow-hidden rounded-xl border border-dashed border-input"
      {...props}
      ref={ref}
    >
      {file ? (
        <>
          <Image source={file} size="full" alt={alt ?? 'File'} />
          <View className="absolute inset-0 items-center justify-center bg-background-foreground/40">
            <PressableIcon
              iconProps={{
                as: TrashIcon,
                className: 'text-background',
              }}
              pressableProps={{ onPress: () => onSelectFile?.(null) }}
            />
          </View>
        </>
      ) : (
        <Pressable onPress={() => onImageSelect()}>
          <Text className="border-b border-dashed border-muted-foreground text-muted-foreground">
            {placeholder}
          </Text>
        </Pressable>
      )}
    </View>
  );
});

FileUploader.displayName = 'FileUploader';

export { FileUploader };
