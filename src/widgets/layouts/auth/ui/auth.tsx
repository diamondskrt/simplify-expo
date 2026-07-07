import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <KeyboardAwareScrollView contentContainerStyle={{ flex: 1 }}>
      {children}
    </KeyboardAwareScrollView>
  );
}
