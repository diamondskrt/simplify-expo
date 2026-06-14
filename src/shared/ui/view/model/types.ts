import type { ScrollView as RNScrollView, View as RNView } from 'react-native';
import type { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

type ViewProps = React.ComponentProps<typeof RNView>;
type SafeAreaViewProps = React.ComponentProps<typeof RNSafeAreaView>;
type ScrollViewProps = React.ComponentProps<typeof RNScrollView>;

export type { ViewProps, SafeAreaViewProps, ScrollViewProps };
