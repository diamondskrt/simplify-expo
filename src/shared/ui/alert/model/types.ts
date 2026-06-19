import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type { alertIconStyle, alertStyle, alertTextStyle } from '../config';
import type { UIAlert } from '../ui';

type IAlertCompProps = Omit<
  React.ComponentPropsWithoutRef<typeof UIAlert>,
  'context'
> &
  VariantProps<typeof alertStyle>;

type IAlertTextProps = React.ComponentPropsWithoutRef<typeof UIAlert.Text> &
  VariantProps<typeof alertTextStyle>;

type IAlertIconProps = React.ComponentPropsWithoutRef<typeof UIAlert.Icon> &
  VariantProps<typeof alertIconStyle> & {
    height?: number;
    width?: number;
  };

type IAlertProps = IAlertCompProps;

export type { IAlertCompProps, IAlertTextProps, IAlertIconProps, IAlertProps };
