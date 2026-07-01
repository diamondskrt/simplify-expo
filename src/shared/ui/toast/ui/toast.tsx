import type { IToastProps } from '../model';

import { ToastComp, ToastDescription, ToastTitle } from './toast-items';

export function Toast({ id, title, description }: IToastProps) {
  const uniqueToastId = 'toast-' + id;

  return (
    <ToastComp nativeID={uniqueToastId} action="muted" variant="solid">
      {title && <ToastTitle>{title}</ToastTitle>}
      <ToastDescription>{description}</ToastDescription>
    </ToastComp>
  );
}
