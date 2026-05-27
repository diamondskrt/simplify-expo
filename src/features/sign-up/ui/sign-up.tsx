import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';

import { PASSWORD_MAX_CHARACTERS_COUNT, useSignUp } from '~/shared/api';
import {
  Button,
  ButtonText,
  FormControlCTextField,
  Heading,
  ScrollView,
  Text,
  VStack,
} from '~/shared/ui';

import { signUpSchema } from '../config';
import type { SignUpFormData } from '../model';

export function SignUp() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  });

  const router = useRouter();

  const { mutateAsync: signUp, isPending } = useSignUp();

  const isSignUpPending = isSubmitting || isPending;

  const onSubmit = async ({ email, password }: SignUpFormData) => {
    try {
      await signUp({ email, password });
      reset();
      router.replace('/(tabs)/profile');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <VStack space="md" className="px-4">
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
            inputFieldProps: {
              placeholder: 'user@example.com',
              keyboardType: 'email-address',
              autoCapitalize: 'none',
            },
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
            inputFieldProps: {
              type: 'password',
              placeholder: '••••••',
              secureTextEntry: true,
            },
          }}
        />

        <FormControlCTextField
          label="Confirm Password"
          errorMessage={errors.confirmPassword?.message}
          isInvalid={Boolean(errors.confirmPassword)}
          cTextFieldProps={{
            name: 'confirmPassword',
            control,
            inputFieldProps: {
              type: 'password',
              placeholder: '••••••',
              secureTextEntry: true,
            },
          }}
        />

        <Button onPress={handleSubmit(onSubmit)} isDisabled={!isValid || isSignUpPending}>
          <ButtonText>Sign Up</ButtonText>
        </Button>

        <Text>
          Already have account?{' '}
          <Link href="/(auth)/sign-in" className="text-primary">
            Sign in
          </Link>
        </Text>
      </VStack>
    </ScrollView>
  );
}
