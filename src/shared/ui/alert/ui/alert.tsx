import React from 'react';

import type { IAlertProps } from '../model';

import { AlertComp } from './alert-items';

const Alert = React.forwardRef<
  React.ComponentRef<typeof AlertComp>,
  IAlertProps
>(function Alert({ children, ...props }, ref) {
  return (
    <AlertComp {...props} ref={ref}>
      {children}
    </AlertComp>
  );
});

Alert.displayName = 'Alert';

export { Alert };
