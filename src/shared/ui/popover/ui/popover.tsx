import React from 'react';

import type { IPopoverProps } from '../model';

import {
  PopoverArrow,
  PopoverBackdrop,
  PopoverBody,
  PopoverComp,
  PopoverContent,
} from './popover-items';

const Popover = React.forwardRef<
  React.ComponentRef<typeof PopoverComp>,
  IPopoverProps
>(function Popover({ children, ...props }, ref) {
  return (
    <PopoverComp {...props} ref={ref}>
      <PopoverBackdrop />
      <PopoverContent>
        <PopoverArrow />
        <PopoverBody>{children}</PopoverBody>
      </PopoverContent>
    </PopoverComp>
  );
});

Popover.displayName = 'Popover';

export { Popover };
