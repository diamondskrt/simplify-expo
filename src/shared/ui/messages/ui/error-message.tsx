import { Text } from '../../text';
import type { IErrorMessageProps } from '../model';

export function ErrorMessage({ error }: IErrorMessageProps) {
  return <Text className="text-center">Error: {error.message}</Text>;
}
