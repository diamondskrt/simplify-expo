import React from 'react';

import { View } from '../../view';
import { cardStyle } from '../config';
import type { ICardProps } from '../model';

const Card = React.forwardRef<React.ComponentRef<typeof View>, ICardProps>(
  function Card({ className, rounded = 'lg', ...props }, ref) {
    return (
      <View
        className={cardStyle({ rounded, class: className })}
        {...props}
        ref={ref}
      />
    );
  }
);

Card.displayName = 'Card';

export { Card };
