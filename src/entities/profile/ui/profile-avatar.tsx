import { Avatar, AvatarFallbackText, AvatarImage } from '~/shared/ui';

import type { ProfileAvatarProps } from '../model';

export function ProfileAvatar({
  avatarUrl,
  size = 'xs',
  ...props
}: ProfileAvatarProps) {
  return (
    <Avatar size={size} {...props}>
      <AvatarFallbackText>SS</AvatarFallbackText>
      {avatarUrl && <AvatarImage source={avatarUrl} alt="Avatar" />}
    </Avatar>
  );
}
