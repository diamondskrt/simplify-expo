import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import { PASSWORD_MAX_CHARACTERS_COUNT, useSignUp } from '~/shared/api';
import { useHandleError } from '~/shared/hooks';
import {
  Button,
  ButtonText,
  FormControlCTextField,
  Heading,
  Text,
  VStack,
} from '~/shared/ui';

import { defaultValues, signUpSchema } from '../config';
import type { SignUpFormData } from '../model';

export function SignUp() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues,
    mode: 'onChange',
  });

  const router = useRouter();

  const { showErrorToast } = useHandleError();

  const { mutateAsync: signUp, isPending } = useSignUp();

  const isSignUpPending = isSubmitting || isPending;

  const onSubmit = async ({ email, password }: SignUpFormData) => {
    try {
      await signUp({ email, password });
      reset(defaultValues);
      router.push({
        pathname: '/profile',
        params: { showOnboardingMessage: 'true' },
      });
    } catch (error) {
      showErrorToast({
        toastId: 'sign-in-error',
        errorMessage: `Error sign-up: ${(error as Error).message}`,
      });
    }
  };

  return (
    <VStack space="md" className="p-4">
      <Heading className="text-center" size="xl">
        Sign Up
      </Heading>

      <FormControlCTextField
        label="Email"
        errorMessage={errors.email?.message}
        isInvalid={Boolean(errors.email)}
        cTextFieldProps={{
          name: 'email',
          control,
          placeholder: 'user@example.com',
          keyboardType: 'email-address',
        }}
      />

      <FormControlCTextField
        label="Password"
        description={`Must be at least ${PASSWORD_MAX_CHARACTERS_COUNT} characters.`}
        errorMessage={errors.password?.message}
        isInvalid={Boolean(errors.password)}
        cTextFieldProps={{
          name: 'password',
          control,
          type: 'password',
          placeholder: '••••••',
          secureTextEntry: true,
        }}
      />

      <FormControlCTextField
        label="Confirm Password"
        errorMessage={errors.confirmPassword?.message}
        isInvalid={Boolean(errors.confirmPassword)}
        cTextFieldProps={{
          name: 'confirmPassword',
          control,
          type: 'password',
          placeholder: '••••••',
          secureTextEntry: true,
        }}
      />

      <Button
        onPress={handleSubmit(onSubmit)}
        isDisabled={!isValid || isSignUpPending}
      >
        <ButtonText>Sign Up</ButtonText>
      </Button>

      <Text>
        Already have account?{' '}
        <Link href="/sign-in" className="text-primary">
          Sign in
        </Link>
      </Text>
    </VStack>
  );
}
