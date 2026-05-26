import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react-native';

import type { IThemeItem } from '../model';

const PREFERRED_THEME = 'light';

const themeItems: IThemeItem[] = [
  {
    icon: SunIcon,
    label: 'light',
  },
  {
    icon: MonitorIcon,
    label: 'system',
  },
  {
    icon: MoonIcon,
    label: 'dark',
  },
];

export { PREFERRED_THEME, themeItems };
