import type { LinkProps } from 'expo-router';

import type { IIConProps } from '~/shared/ui';

interface ITab {
  name: string;
  label: string;
  href: LinkProps['href'];
  icon: IIConProps['as'];
  hide?: boolean;
}

export type { ITab };
