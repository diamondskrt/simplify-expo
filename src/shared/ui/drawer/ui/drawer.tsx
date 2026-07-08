import { createMotionAnimatedComponent, Motion } from '@legendapp/motion';
import * as DialogPrimitive from '@rn-primitives/dialog';
import { cssInterop } from 'nativewind';
import React from 'react';

import { Icon } from '../../icon';
import { Pressable } from '../../pressable';
import { ScrollView, View } from '../../view';
import {
  drawerBackdropStyle,
  drawerBodyStyle,
  drawerCloseButtonStyle,
  drawerContentStyle,
  drawerFooterStyle,
  drawerHeaderStyle,
  drawerStyle,
  screenHeight,
  screenWidth,
  sizes,
} from '../config';
import type {
  IAnimatedPressableProps,
  IDrawerBackdropProps,
  IDrawerBodyProps,
  IDrawerCloseButtonProps,
  IDrawerContentProps,
  IDrawerFooterProps,
  IDrawerHeaderProps,
  IDrawerProps,
  IMotionViewProps,
} from '../model';

const AnimatedPressable = createMotionAnimatedComponent(
  Pressable
) as React.ComponentType<IAnimatedPressableProps>;

const MotionView = Motion.View as React.ComponentType<IMotionViewProps>;

const DrawerPortal = DialogPrimitive.Portal;
const UIDrawer = DialogPrimitive.Root;
const UIDrawerBackdrop = AnimatedPressable;
const UIDrawerContent = MotionView;
const UIDrawerHeader = View;
const UIDrawerBody = ScrollView;
const UIDrawerFooter = View;
const UIDrawerCloseButton = Icon;

cssInterop(AnimatedPressable, { className: 'style' });
cssInterop(MotionView, { className: 'style' });

const Drawer = React.forwardRef<
  React.ComponentRef<typeof UIDrawer>,
  IDrawerProps
>(function Drawer({ className, ...props }, ref) {
  return (
    <UIDrawer
      ref={ref}
      {...props}
      pointerEvents="box-none"
      className={drawerStyle({ class: className })}
    />
  );
});

const DrawerBackdrop = React.forwardRef<
  React.ComponentRef<typeof UIDrawerBackdrop>,
  IDrawerBackdropProps
>(function DrawerBackdrop({ className, ...props }, ref) {
  return (
    <UIDrawerBackdrop
      ref={ref}
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        type: 'spring',
        damping: 18,
        stiffness: 250,
        opacity: {
          type: 'timing',
          duration: 250,
        },
      }}
      {...props}
      className={drawerBackdropStyle({
        class: className,
      })}
    />
  );
});

function DrawerContent({
  className,
  size: parentSize = 'sm',
  anchor: parentAnchor = 'left',
  ...props
}: IDrawerContentProps) {
  const drawerHeight = screenHeight * (sizes[parentSize] || sizes.md);
  const drawerWidth = screenWidth * (sizes[parentSize] || sizes.md);

  const isHorizontal = parentAnchor === 'left' || parentAnchor === 'right';

  const initialObj = isHorizontal
    ? { x: parentAnchor === 'left' ? -drawerWidth : drawerWidth }
    : { y: parentAnchor === 'top' ? -drawerHeight : drawerHeight };

  const animateObj = isHorizontal ? { x: 0 } : { y: 0 };

  const exitObj = isHorizontal
    ? { x: parentAnchor === 'left' ? -drawerWidth : drawerWidth }
    : { y: parentAnchor === 'top' ? -drawerHeight : drawerHeight };

  const customClass = isHorizontal
    ? `top-0 ${parentAnchor === 'left' ? 'left-0' : 'right-0'}`
    : `left-0 ${parentAnchor === 'top' ? 'top-0' : 'bottom-0'}`;

  return (
    <UIDrawerContent
      initial={initialObj}
      animate={animateObj}
      exit={exitObj}
      transition={{
        type: 'timing',
        duration: 300,
      }}
      {...props}
      className={drawerContentStyle({
        parentVariants: {
          size: parentSize,
          anchor: parentAnchor,
        },
        class: `${className} ${customClass}`,
      })}
      pointerEvents="auto"
    />
  );
}

const DrawerHeader = React.forwardRef<
  React.ComponentRef<typeof UIDrawerHeader>,
  IDrawerHeaderProps
>(function DrawerHeader({ className, ...props }, ref) {
  return (
    <UIDrawerHeader
      ref={ref}
      {...props}
      className={drawerHeaderStyle({
        class: className,
      })}
    />
  );
});

const DrawerBody = React.forwardRef<
  React.ComponentRef<typeof UIDrawerBody>,
  IDrawerBodyProps
>(function DrawerBody({ className, ...props }, ref) {
  return (
    <UIDrawerBody
      ref={ref}
      {...props}
      className={drawerBodyStyle({
        class: className,
      })}
    />
  );
});

const DrawerFooter = React.forwardRef<
  React.ComponentRef<typeof UIDrawerFooter>,
  IDrawerFooterProps
>(function DrawerFooter({ className, ...props }, ref) {
  return (
    <UIDrawerFooter
      ref={ref}
      {...props}
      className={drawerFooterStyle({
        class: className,
      })}
    />
  );
});

const DrawerCloseButton = React.forwardRef<
  React.ComponentRef<typeof UIDrawerCloseButton>,
  IDrawerCloseButtonProps
>(function DrawerCloseButton({ className, ...props }, ref) {
  return (
    <UIDrawerCloseButton
      ref={ref}
      {...props}
      className={drawerCloseButtonStyle({
        class: className,
      })}
    />
  );
});

Drawer.displayName = 'Drawer';
DrawerBackdrop.displayName = 'DrawerBackdrop';
DrawerContent.displayName = 'DrawerContent';
DrawerHeader.displayName = 'DrawerHeader';
DrawerBody.displayName = 'DrawerBody';
DrawerFooter.displayName = 'DrawerFooter';
DrawerCloseButton.displayName = 'DrawerCloseButton';

export {
  UIDrawer,
  UIDrawerBackdrop,
  UIDrawerContent,
  UIDrawerHeader,
  UIDrawerBody,
  UIDrawerFooter,
  UIDrawerCloseButton,
  Drawer,
  DrawerPortal,
  DrawerBackdrop,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
};
