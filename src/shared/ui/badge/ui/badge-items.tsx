import { PrimitiveIcon, UIIcon } from '@gluestack-ui/core/icon/creator';
import {
  useStyleContext,
  withStyleContext,
} from '@gluestack-ui/utils/nativewind-utils';
import { cssInterop } from 'nativewind';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import type { Svg } from 'react-native-svg';

import { badgeIconStyle, badgeStyle, badgeTextStyle, SCOPE } from '../config';
import type {
  IBadgeCompProps,
  IBadgeIconProps,
  IBadgeTextProps,
} from '../model';

const UIContextView = withStyleContext(View, SCOPE);

cssInterop(PrimitiveIcon, {
  className: {
    target: 'style',
    nativeStyleToProp: {
      height: true,
      width: true,
      fill: true,
      color: 'classNameColor',
      stroke: true,
    },
  },
});

const BadgeComp = React.forwardRef<
  React.ComponentRef<typeof UIContextView>,
  IBadgeCompProps
>(function BadgeComp(
  {
    children,
    action = 'default',
    variant = 'solid',
    size = 'md',
    className,
    ...props
  },
  ref
) {
  const contextValue = useMemo(
    () => ({ action, variant, size }),
    [action, variant, size]
  );

  return (
    <UIContextView
      ref={ref}
      className={badgeStyle({ action, variant, class: className })}
      {...props}
      context={contextValue}
    >
      {children}
    </UIContextView>
  );
});

const BadgeText = React.forwardRef<
  React.ComponentRef<typeof Text>,
  IBadgeTextProps
>(function BadgeText({ children, className, size, ...props }, ref) {
  const { size: parentSize, action: parentAction } = useStyleContext(SCOPE);
  return (
    <Text
      ref={ref}
      className={badgeTextStyle({
        parentVariants: {
          size: parentSize,
          action: parentAction,
        },
        size,
        class: className,
      })}
      {...props}
    >
      {children}
    </Text>
  );
});

const BadgeIcon = React.forwardRef<
  React.ComponentRef<typeof Svg>,
  IBadgeIconProps
>(function BadgeIcon({ className, size, ...props }, ref) {
  const { size: parentSize, action: parentAction } = useStyleContext(SCOPE);

  return (
    <UIIcon
      className={badgeIconStyle({
        parentVariants: {
          size: parentSize,
          action: parentAction,
        },
        size,
        class: className,
      })}
      {...props}
      ref={ref}
    />
  );
});

BadgeComp.displayName = 'BadgeComp';
BadgeText.displayName = 'BadgeText';
BadgeIcon.displayName = 'BadgeIcon';

export { UIContextView, BadgeComp, BadgeIcon, BadgeText };
