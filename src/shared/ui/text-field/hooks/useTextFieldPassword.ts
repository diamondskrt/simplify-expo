import { useMemo, useState } from 'react';

import type { IInputFieldProps } from '../../input';

export function useTextFieldPassword(propType: IInputFieldProps['type']) {
  const [type, setType] = useState<IInputFieldProps['type']>(propType);
  const isShowPassword = useMemo(() => type === 'text', [type]);
  const onChangePasswordType = () => {
    setType((prevType) => (prevType === 'password' ? 'text' : 'password'));
  };

  const secureTextEntry = useMemo(
    () => type === 'password' && !isShowPassword,
    [type, isShowPassword]
  );

  return {
    type,
    isShowPassword,
    onChangePasswordType,
    secureTextEntry,
  };
}
