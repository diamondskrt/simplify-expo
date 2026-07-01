import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import { PASSWORD_MAX_CHARACTERS_COUNT, useSignIn } from '~/shared/api';
import { useHandleError } from '~/shared/hooks';
import {
  Button,
  ButtonText,
  FormControlCTextField,
  Heading,
  Text,
  VStack,
} from '~/shared/ui';

import { defaultValues, signInSchema } from '../config';
import type { SignInFormData } from '../model';

export function SignIn() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues,
    mode: 'onChange',
  });

  const router = useRouter();

  const { showErrorToast } = useHandleError();

  const { mutateAsync: signIn, isPending } = useSignIn();

  const isSignInPending = isSubmitting || isPending;

  const onSubmit = async (data: SignInFormData) => {
    try {
      await signIn(data);
      reset(defaultValues);
      router.push('/profile');
    } catch (error) {
      showErrorToast({
        toastId: 'sign-in-error',
        errorMessage: `Error sign-in: ${(error as Error).message}`,
      });
    }
  };

  return (
    <VStack space="md" className="p-4">
      <Heading className="text-center" size="xl">
        Sign In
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

      <Button
        onPress={handleSubmit(onSubmit)}
        isDisabled={!isValid || isSignInPending}
      >
        <ButtonText>Sign In</ButtonText>
      </Button>

      <Text>
        Don&apos;t have an account?{' '}
        <Link href="/sign-up" className="text-primary">
          Sign up
        </Link>
      </Text>
    </VStack>
  );
}
