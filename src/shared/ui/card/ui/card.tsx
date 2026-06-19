import React from 'react';

import { View } from '../../view';
import { cardStyle } from '../config';
import type { ICardProps } from '../model';

const Card = React.forwardRef<React.ComponentRef<typeof View>, ICardProps>(
  function Card({ className, size = 'md', ...props }, ref) {
    return (
      <View
        className={cardStyle({ size, class: className })}
        {...props}
        ref={ref}
      />
    );
  }
);

Card.displayName = 'Card';

export { Card };
