import type { IIConProps } from '../../icon';
import type { EThemes } from '../config';

interface IThemeItem {
  icon: IIConProps['as'];
  label: EThemes;
}

export type { IThemeItem };
