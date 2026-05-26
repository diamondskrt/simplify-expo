import { View } from '~/shared/ui';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return <View className="h-screen">{children}</View>;
}
