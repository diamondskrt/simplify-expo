import type { ReactNode } from 'react';
import type { ViewProps } from 'react-native';

interface IGluestackUIProviderProps {
  children: ReactNode;
  style?: ViewProps['style'];
}

export type { IGluestackUIProviderProps };
