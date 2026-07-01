import {
  ChartPieIcon,
  HomeIcon,
  LockIcon,
  SearchIcon,
  UserIcon,
} from 'lucide-react-native';

import type { ITab } from '../model';

const tabs: ITab[] = [
  {
    name: 'tabs-home',
    href: '/',
    label: 'Home',
    icon: HomeIcon,
  },
  {
    name: 'tabs-subscription-list',
    href: '/subscription/list',
    label: 'Subscription List',
    icon: SearchIcon,
  },
  {
    name: 'tabs-subscription-create',
    href: '/subscription/create',
    label: 'Subscription Create',
    icon: LockIcon,
    hide: true,
  },
  {
    name: 'tabs-subscription-edit',
    href: '/subscription/[id]/edit',
    label: 'Subscription Edit',
    icon: LockIcon,
    hide: true,
  },
  {
    name: 'tabs-subscription-show',
    href: '/subscription/[id]',
    label: 'Subscription Show',
    icon: LockIcon,
    hide: true,
  },
  {
    name: 'tabs-charts',
    href: '/charts',
    label: 'Charts',
    icon: ChartPieIcon,
  },
  {
    name: 'tabs-profile',
    href: '/profile',
    label: 'Profile',
    icon: UserIcon,
  },
];

export { tabs };
