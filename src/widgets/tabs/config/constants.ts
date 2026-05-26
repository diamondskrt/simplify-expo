import { HomeIcon, SearchIcon } from 'lucide-react-native';

import type { ITab } from '../model';

const tabs: ITab[] = [
  {
    name: 'home',
    href: '/',
    label: 'Home',
    icon: HomeIcon,
  },
  {
    name: 'subscription-list',
    href: '/subscription/list',
    label: 'Subscription List',
    icon: SearchIcon,
  },
];

export { tabs };
