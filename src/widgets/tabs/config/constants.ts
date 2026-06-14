import { HomeIcon, SearchIcon, UserIcon } from 'lucide-react-native';

import type { ITab } from '../model';

const tabs: ITab[] = [
  {
    name: 'tabs-home',
    href: '/(tabs)',
    label: 'Home',
    icon: HomeIcon,
  },
  {
    name: 'tabs-subscription-list',
    href: '/(tabs)/subscription/list',
    label: 'Subscription List',
    icon: SearchIcon,
  },
  {
    name: 'tabs-profile',
    href: '/(tabs)/profile',
    label: 'Profile',
    icon: UserIcon,
  },
];

export { tabs };
