import { ScrollView } from '~/shared/ui';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      contentContainerStyle={{ flex: 1, justifyContent: 'center' }}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}
