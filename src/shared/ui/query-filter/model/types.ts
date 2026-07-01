import type { ISelectProps } from '../../select';
import type { ITextFieldProps } from '../../text-field';

interface IBaseQueryFilterProps {
  queryKey: string;
}

type IQueryFilterProps = IBaseQueryFilterProps &
  (
    | {
        type: 'select';
        filterProps: ISelectProps;
      }
    | {
        type: 'textField';
        filterProps: ITextFieldProps;
      }
  );

export type { IQueryFilterProps };
