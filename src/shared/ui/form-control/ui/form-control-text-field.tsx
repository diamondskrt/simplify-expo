import { AlertCircleIcon } from 'lucide-react-native';
import React from 'react';

import { TextField } from '../../text-field';
import type { IFormControlTextFieldProps } from '../model';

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

export function FormControlTextField({
  label,
  description,
  errorMessage,
  textFieldProps,
  isDisabled,
  ...formControlProps
}: IFormControlTextFieldProps) {
  return (
    <FormControl {...formControlProps} isDisabled={isDisabled}>
      <FormControlLabel>
        <FormControlLabelText>{label}</FormControlLabelText>
      </FormControlLabel>
      <TextField {...textFieldProps} isDisabled={isDisabled} />
      {description && (
        <FormControlHelper>
          <FormControlHelperText>{description}</FormControlHelperText>
        </FormControlHelper>
      )}
      {errorMessage && (
        <FormControlError>
          <FormControlErrorIcon as={AlertCircleIcon} className="text-error" />
          <FormControlErrorText className="text-error">
            {errorMessage}
          </FormControlErrorText>
        </FormControlError>
      )}
    </FormControl>
  );
}
