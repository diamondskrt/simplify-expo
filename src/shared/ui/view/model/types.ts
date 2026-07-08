import type {
  ScrollView as RNScrollView,
  ViewProps as RNViewProps,
} from 'react-native';
import type { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

type ViewProps = RNViewProps;
type SafeAreaViewProps = React.ComponentProps<typeof RNSafeAreaView>;
type ScrollViewProps = React.ComponentProps<typeof RNScrollView>;

export type { ViewProps, SafeAreaViewProps, ScrollViewProps };
