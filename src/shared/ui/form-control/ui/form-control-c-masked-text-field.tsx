import { AlertCircleIcon } from 'lucide-react-native';
import React from 'react';
import type { FieldValues } from 'react-hook-form';

import { CMaskedTextField } from '../../text-field';
import type { IFormControlCMaskedTextFieldProps } from '../model';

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

export function FormControlCMaskedTextField<T extends FieldValues>({
  label,
  description,
  errorMessage,
  cMaskedTextFieldProps,
  ...formControlProps
}: IFormControlCMaskedTextFieldProps<T>) {
  return (
    <FormControl {...formControlProps}>
      <FormControlLabel>
        <FormControlLabelText>{label}</FormControlLabelText>
      </FormControlLabel>
      <CMaskedTextField {...cMaskedTextFieldProps} />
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
