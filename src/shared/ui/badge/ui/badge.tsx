import React from 'react';

import type { IBadgeProps } from '../model';

import { BadgeComp, BadgeText } from './badge-items';

const Badge = React.forwardRef<
  React.ComponentRef<typeof BadgeComp>,
  IBadgeProps
>(function Badge({ label, ...props }, ref) {
  return (
    <BadgeComp ref={ref} {...props}>
      <BadgeText>{label}</BadgeText>
    </BadgeComp>
  );
});

Badge.displayName = 'Badge';

export { Badge };
