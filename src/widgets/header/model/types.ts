import type { LinkProps } from 'expo-router';

import type { IIConProps } from '~/shared/ui';

interface IHeaderDrawerProps {
  isOpen: boolean;
  setIsOpen: (show: boolean) => void;
}

interface IMenuItem {
  name: string;
  label: string;
  href: LinkProps['href'];
  icon: IIConProps['as'];
  hide?: boolean;
}

export type { IHeaderDrawerProps, IMenuItem };
