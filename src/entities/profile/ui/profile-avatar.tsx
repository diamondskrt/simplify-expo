import { Avatar, AvatarFallbackText, AvatarImage } from '~/shared/ui';

import { useProfile } from '../hooks';
import type { ProfileAvatarProps } from '../model';

export function ProfileAvatar({ size = 'xs', ...props }: ProfileAvatarProps) {
  const { profile } = useProfile();

  return (
    <Avatar size={size} {...props}>
      <AvatarFallbackText>SS</AvatarFallbackText>
      {profile?.avatarUrl && (
        <AvatarImage source={profile.avatarUrl} alt="Avatar" />
      )}
    </Avatar>
  );
}
