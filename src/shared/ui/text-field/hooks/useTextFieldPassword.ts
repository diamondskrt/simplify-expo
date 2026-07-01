import { useState } from 'react';

export function useTextFieldPassword(propType?: string) {
  const [type, setType] = useState(propType ?? false);
  const isShowPassword = type === 'password';
  const onChangePasswordType = () => {
    setType((type) => (type === 'text' ? 'password' : 'text'));
  };

  return {
    type,
    isShowPassword,
    onChangePasswordType,
  };
}
