import type { TabTriggerProps } from 'expo-router/ui';

import type { IIConProps } from '~/shared/ui';

interface ITab {
  name: string;
  label: string;
  href: TabTriggerProps['href'];
  icon: IIConProps['as'];
  hide?: boolean;
}

export type { ITab };
