import type { IIConProps } from '../../icon';

type ITheme = 'light' | 'dark' | 'system';

interface IThemeItem {
  icon: IIConProps['as'];
  label: ITheme;
}

export type { ITheme, IThemeItem };
