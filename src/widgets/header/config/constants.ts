import { ChartPieIcon, SearchIcon, UserIcon } from 'lucide-react-native';

import type { IMenuItem } from '../model';

const menuItems: IMenuItem[] = [
  {
    name: 'tabs-profile',
    href: '/profile',
    label: 'Profile',
    icon: UserIcon,
  },
  {
    name: 'tabs-subscription-list',
    href: '/subscription/list',
    label: 'My subscriptions',
    icon: SearchIcon,
  },
  {
    name: 'tabs-charts',
    href: '/charts',
    label: 'Analytics',
    icon: ChartPieIcon,
  },
];

export { menuItems };
