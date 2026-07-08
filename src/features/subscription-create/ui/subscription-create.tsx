import { Controller } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { paymentIntervalItems, statusItems } from '~/entities/subscription';
import {
  Button,
  ButtonText,
  FileUploader,
  FormControlCMaskedTextField,
  FormControlCSelect,
  FormControlCTextField,
  FormControlCustomComponent,
  VStack,
} from '~/shared/ui';

import { useSubscriptionCreate } from '../hooks';

export function SubscriptionCreate() {
  const { control, errors, isPending, isBtnDisabled, handleSubmit, onSubmit } =
    useSubscriptionCreate();

  return (
    <KeyboardAwareScrollView>
      <VStack space="md" className="px-4 py-4">
        <FormControlCustomComponent
          label="Image url"
          errorMessage={errors.imgUrl?.message}
          isInvalid={Boolean(errors.imgUrl)}
        >
          <Controller
            name="imgUrl"
            control={control}
            render={({ field: { onChange, value } }) => (
              <FileUploader
                file={value}
                onSelectFile={onChange}
                placeholder="Select an image"
              />
            )}
          />
        </FormControlCustomComponent>
        <FormControlCTextField
          label="Title"
          errorMessage={errors.title?.message}
          isInvalid={Boolean(errors.title)}
          cTextFieldProps={{
            name: 'title',
            control,
            placeholder: 'Title',
          }}
          isDisabled={isPending}
        />
        <FormControlCTextField
          label="Description"
          errorMessage={errors.description?.message}
          isInvalid={Boolean(errors.description)}
          cTextFieldProps={{
            name: 'description',
            control,
            placeholder: 'Description',
          }}
          isDisabled={isPending}
        />
        <FormControlCSelect
          label="Payment Interval"
          errorMessage={errors.paymentInterval?.message}
          isInvalid={Boolean(errors.paymentInterval)}
          cSelectProps={{
            name: 'paymentInterval',
            control,
            items: paymentIntervalItems,
          }}
          isDisabled={isPending}
        />
        <FormControlCMaskedTextField
          label="Payment Date"
          description="Payment date must be today or within the last year."
          errorMessage={errors.paymentDate?.message}
          isInvalid={Boolean(errors.paymentDate)}
          cMaskedTextFieldProps={{
            name: 'paymentDate',
            control,
            placeholder: 'Payment Date',
            mask: '9999/99/99',
            keyboardType: 'numeric',
          }}
          isDisabled={isPending}
        />
        <FormControlCTextField
          label="Price"
          description="Price must be between 0.01 and 9999.99"
          errorMessage={errors.price?.message}
          isInvalid={Boolean(errors.price)}
          cTextFieldProps={{
            name: 'price',
            control,
            placeholder: 'Price',
            keyboardType: 'decimal-pad',
          }}
          isDisabled={isPending}
        />
        <FormControlCSelect
          label="Status"
          errorMessage={errors.status?.message}
          isInvalid={Boolean(errors.status)}
          cSelectProps={{
            name: 'status',
            control,
            items: statusItems,
            selectContentProps: {
              side: 'top',
            },
          }}
          isDisabled={isPending}
        />
        <Button onPress={handleSubmit(onSubmit)} isDisabled={isBtnDisabled}>
          <ButtonText>Create</ButtonText>
        </Button>
      </VStack>
    </KeyboardAwareScrollView>
  );
}
