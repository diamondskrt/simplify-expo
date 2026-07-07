import { Controller } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { ProfileAvatar } from '~/entities/profile';
import {
  Button,
  ButtonText,
  FormControlCTextField,
  FormControlTextField,
  Menu,
  Popover,
  Text,
  VStack,
} from '~/shared/ui';

import type { PROFILE_AVATAR_URL_ACTION } from '../config';
import { profileAvatarEditItems } from '../config';
import { useProfileUpdate } from '../hooks';

export function ProfileUpdate() {
  const {
    authUser,
    control,
    errors,
    isPending,
    isBtnDisabled,
    showOnboardingMessage,
    handleCloseOnboardingMessage,
    handleSubmit,
    handleImageSelect,
    onSubmit,
  } = useProfileUpdate();

  return (
    <KeyboardAwareScrollView>
      <VStack space="md" className="px-4 py-4">
        <Controller
          name="avatarUrl"
          control={control}
          render={({ field: { value, onChange } }) => (
            <VStack space="md" className="items-center">
              <Popover
                isOpen={Boolean(showOnboardingMessage)}
                placement="top"
                onClose={() => handleCloseOnboardingMessage()}
                trigger={(triggerProps) => (
                  <ProfileAvatar
                    avatarUrl={value}
                    size="xl"
                    {...triggerProps}
                  />
                )}
              >
                <VStack>
                  <Text className="font-medium">Welcome on board!</Text>
                  <Text>You can update your profile here</Text>
                </VStack>
              </Popover>

              <Menu
                trigger={({ ...triggerProps }) => {
                  return (
                    <Button isDisabled={isPending} {...triggerProps} size="xs">
                      <ButtonText>Edit</ButtonText>
                    </Button>
                  );
                }}
                placement="bottom"
                offset={5}
                items={profileAvatarEditItems}
                closeOnSelect
                onSelect={(value) =>
                  handleImageSelect(
                    value as PROFILE_AVATAR_URL_ACTION,
                    onChange
                  )
                }
              />
            </VStack>
          )}
        />

        <FormControlCTextField
          label="First name"
          errorMessage={errors.firstName?.message}
          isInvalid={Boolean(errors.firstName)}
          cTextFieldProps={{
            name: 'firstName',
            control,
            placeholder: 'First name',
          }}
          isDisabled={isPending}
        />
        <FormControlCTextField
          label="Last name"
          errorMessage={errors.lastName?.message}
          isInvalid={Boolean(errors.lastName)}
          cTextFieldProps={{
            name: 'lastName',
            control,
            placeholder: 'Last name',
          }}
          isDisabled={isPending}
        />
        <FormControlTextField
          label="Email"
          textFieldProps={{
            placeholder: 'Email',
            value: authUser?.email ?? '',
          }}
          isDisabled
        />
        <Button onPress={handleSubmit(onSubmit)} isDisabled={isBtnDisabled}>
          <ButtonText>Save</ButtonText>
        </Button>
      </VStack>
    </KeyboardAwareScrollView>
  );
}
