import {
  HatGlassesIcon,
  HomeIcon,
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
    icon: HatGlassesIcon,
    hide: true,
  },
  {
    name: 'tabs-subscription-edit',
    href: '/subscription/[id]/edit',
    label: 'Subscription Edit',
    icon: HatGlassesIcon,
    hide: true,
  },
  {
    name: 'tabs-subscription-show',
    href: '/subscription/[id]',
    label: 'Subscription Show',
    icon: HatGlassesIcon,
    hide: true,
  },
  {
    name: 'tabs-profile',
    href: '/profile',
    label: 'Profile',
    icon: UserIcon,
  },
];

export { tabs };
