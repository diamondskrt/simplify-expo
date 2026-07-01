import {
  useStyleContext,
  withStyleContext,
} from '@gluestack-ui/utils/nativewind-utils';
import { Motion } from '@legendapp/motion';
import { cssInterop } from 'nativewind';
import React from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';

import {
  SCOPE,
  toastDescriptionStyle,
  toastStyle,
  toastTitleStyle,
} from '../config';
import type {
  IMotionViewProps,
  IToastCompProps,
  IToastDescriptionProps,
  IToastTitleProps,
} from '../model';

const MotionView = Motion.View as React.ComponentType<IMotionViewProps>;

cssInterop(MotionView, { className: 'style' });

const Root = withStyleContext(View, SCOPE);

const ToastComp = React.forwardRef<
  React.ComponentRef<typeof Root>,
  IToastCompProps
>(function ToastComp(
  { className, variant = 'solid', action = 'muted', ...props },
  ref
) {
  return (
    <Root
      ref={ref}
      className={toastStyle({ variant, action, class: className })}
      context={{ variant, action }}
      {...props}
    />
  );
});

const ToastTitle = React.forwardRef<
  React.ComponentRef<typeof Text>,
  IToastTitleProps
>(function ToastTitle({ className, size = 'md', children, ...props }, ref) {
  const { variant: parentVariant, action: parentAction } =
    useStyleContext(SCOPE);
  React.useEffect(() => {
    // Issue from react-native side
    // Hack for now, will fix this later
    AccessibilityInfo.announceForAccessibility(children as string);
  }, [children]);

  return (
    <Text
      {...props}
      ref={ref}
      aria-live="assertive"
      aria-atomic="true"
      role="alert"
      className={toastTitleStyle({
        size,
        class: className,
        parentVariants: {
          variant: parentVariant,
          action: parentAction,
        },
      })}
    >
      {children}
    </Text>
  );
});

const ToastDescription = React.forwardRef<
  React.ComponentRef<typeof Text>,
  IToastDescriptionProps
>(function ToastDescription({ className, size = 'md', ...props }, ref) {
  const { variant: parentVariant } = useStyleContext(SCOPE);
  return (
    <Text
      ref={ref}
      {...props}
      className={toastDescriptionStyle({
        size,
        class: className,
        parentVariants: {
          variant: parentVariant,
        },
      })}
    />
  );
});

ToastComp.displayName = 'ToastComp';
ToastTitle.displayName = 'ToastTitle';
ToastDescription.displayName = 'ToastDescription';

export { MotionView, Root, ToastComp, ToastTitle, ToastDescription };
