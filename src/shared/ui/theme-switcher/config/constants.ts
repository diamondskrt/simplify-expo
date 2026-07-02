import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react-native';

import type { IThemeItem } from '../model';

enum EThemes {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

const PREFERRED_THEME = EThemes.DARK;

const DARK_BACKGROUND_COLOR = '#242528';
const LIGHT_BACKGROUND_COLOR = '#ffffff';

const themeItems: IThemeItem[] = [
  {
    icon: SunIcon,
    label: EThemes.LIGHT,
  },
  {
    icon: MonitorIcon,
    label: EThemes.SYSTEM,
  },
  {
    icon: MoonIcon,
    label: EThemes.DARK,
  },
];

export {
  PREFERRED_THEME,
  DARK_BACKGROUND_COLOR,
  LIGHT_BACKGROUND_COLOR,
  themeItems,
  EThemes,
};
