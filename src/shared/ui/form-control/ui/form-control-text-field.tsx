import { AlertCircleIcon } from 'lucide-react-native';
import React from 'react';

import { TextField } from '../../text-field';
import type { IFormControlTextFieldProps } from '../model';
import type { UIFormControl } from '../ui';

import {
  FormControl,
  FormControlError,
  FormControlErrorIcon,
  FormControlErrorText,
  FormControlHelper,
  FormControlHelperText,
  FormControlLabel,
  FormControlLabelText,
} from './form-control-items';

const FormControlTextField = React.forwardRef<
  React.ComponentRef<typeof UIFormControl>,
  IFormControlTextFieldProps
>(function FormControlTextField(
  { label, description, errorMessage, textFieldProps, ...props },
  ref,
) {
  return (
    <FormControl {...props} ref={ref}>
      <FormControlLabel>
        <FormControlLabelText>{label}</FormControlLabelText>
      </FormControlLabel>
      <TextField {...textFieldProps} />
      {description && (
        <FormControlHelper>
          <FormControlHelperText>{description}</FormControlHelperText>
        </FormControlHelper>
      )}
      {errorMessage && (
        <FormControlError>
          <FormControlErrorIcon as={AlertCircleIcon} className="text-error" />
          <FormControlErrorText className="text-error">{errorMessage}</FormControlErrorText>
        </FormControlError>
      )}
    </FormControl>
  );
});

FormControlTextField.displayName = 'FormControlTextField';

export { FormControlTextField };
